import test from 'node:test';
import assert from 'node:assert/strict';
import {civicIndex} from '../public/core/civic-life.mjs';
const source={scene_id:'s1',event_id:'event'};
const life=(kind,id,fields)=>({player_life_version:1,life_kind:kind,record_id:id,key:'player-life:'+kind+':'+id,source,...fields});
const fixtures=(status='open')=>[
 {key:'social:group:g',social_record_version:1,social_kind:'group',record_id:'g',status:'active',source},
 {key:'dynamics:institution:i',dynamics_version:1,dynamics_kind:'institution',record_id:'i',group_id:'g',status:'operating',source},
 {key:'social:membership:m',social_record_version:1,social_kind:'membership',group_id:'g',actor:'Ada',status:'member',source},
 life('civic_office','o',{actor:'Ada',institution_id:'i',role:'magistrate',status:'active'}),
 life('civic_case','c',{actor:'Ada',institution_id:'i',case_kind:'criminal',parties:['Ben','Clara'],title:'Case',description:'Allegation',status}),
 life('civic_notice','n',{actor:'Ben',sender:'Ada',target_kind:'case',target_id:'c',notice_kind:'opened',role:'party',status:'delivered'}),
 life('civic_submission','s',{actor:'Ben',case_id:'c',submission_kind:'witness_statement',title:'Statement',description:'Disputed account',status:'submitted'})
];
const index=(records,opts)=>civicIndex({worldFacts:records},opts);
test('authorized handler reviews submissions without treating testimony as fact',()=>{
 const r=index(fixtures()).caseReview('c','Ada');
 assert.equal(r.stage,'investigation_review');
 assert.equal(r.submissions.records[0].certainty,'submitted_not_proven');
 assert.deepEqual(r.parties_without_recorded_stage_notice,['Clara']);
});
test('unrelated actor and revoked officer cannot retrieve procedural review',()=>{
 assert.equal(index(fixtures()).caseReview('c','Ben'),null);
 const rows=fixtures();rows.find(r=>r.life_kind==='civic_office').status='revoked';
 assert.equal(index(rows).caseReview('c','Ada'),null);
});
test('incomplete history suppresses review',()=>{
 assert.equal(index(fixtures(),{complete:false}).caseReview('c','Ada'),null);
});
test('issued decision is separate from case closure and delivery',()=>{
 const rows=fixtures('hearing');rows.push(life('civic_decision','d',{actor:'Ada',case_id:'c',disposition:'resolved',outcome:'Decision recorded',status:'issued'}));
 let r=index(rows).caseReview('c','Ada');
 assert.equal(r.stage,'decision_issued_requires_closure');
 assert.equal(r.issued_decision.id,'d');
 assert.deepEqual(r.parties_without_recorded_decision_notice,[]);
 rows.find(x=>x.life_kind==='civic_case').status='closed';
 r=index(rows).caseReview('c','Ada');
 assert.equal(r.stage,'closed');
 assert.deepEqual(r.parties_without_recorded_decision_notice,['Ben','Clara']);
});
test('case review appears in director opportunity, not ordinary player notice',()=>{
 const i=index(fixtures());
 const r=i.opportunities().find(x=>x.kind==='civic_case_review');
 assert.equal(r.info.civic.procedural_review.case_id,'c');
 assert.equal(i.view('Ben').notices.records[0].procedural_review,undefined);
 assert.equal(i.view('Ben').managed_cases.total,0);
});
