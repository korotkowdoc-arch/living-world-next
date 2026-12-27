import test from 'node:test';
import assert from 'node:assert/strict';
import {justiceEnforcementReview} from '../public/core/civic-life.mjs';
const source={scene_id:'s1',event_id:'e'};
const row=(life_kind,record_id,extra)=>({player_life_version:1,life_kind,record_id,key:'player-life:'+life_kind+':'+record_id,source,...extra});
const c=row('civic_case','case',{actor:'Judge',institution_id:'court',title:'Case',parties:['Ada','Ben'],case_kind:'criminal',status:'closed'});
const d=row('civic_decision','decision',{actor:'Judge',case_id:'case',status:'issued',disposition:'resolved',outcome:'Decision recorded'});
const n=(actor)=>row('civic_notice','notice-'+actor,{actor,sender:'Judge',target_kind:'case',target_id:'case',notice_kind:'decision',role:'party',status:'delivered'});
const review=(worldFacts,opts={})=>justiceEnforcementReview({worldFacts},[{id:'s1'}],opts);
test('issued decision with open case needs separate closure',()=>{
 const r=review([{...c,status:'hearing'},d]).records[0];assert.equal(r.stage,'issued_requires_closure');assert.equal(r.enforcement_status,'not_established_by_procedural_records');
});
test('closed case reports missing notice records independently',()=>{
 const r=review([c,d,n('Ada')]).records[0];assert.equal(r.stage,'closed_notice_review');assert.deepEqual(r.parties_without_recorded_decision_notice,['Ben']);
});
test('complete notices do not establish sentence or enforcement',()=>{
 const r=review([c,d,n('Ada'),n('Ben')]).records[0];assert.equal(r.stage,'recorded_closure_and_notices');assert.equal(r.enforcement_status,'not_established_by_procedural_records');assert.equal(r.handler_currently_authorized,false);
});
test('missing duplicate or conflicting decisions remain review cues',()=>{
 assert.equal(review([c]).records[0].stage,'decision_record_requires_review');
 assert.equal(review([c,d,{...d,record_id:'other',key:'other'}]).records[0].decision,null);
 assert.equal(review([c,{...d,disposition:'dismissed'}]).records[0].stage,'closure_disposition_requires_review');
});
test('foreign branch notices and decisions cannot establish closure evidence',()=>{
 const r=review([c,{...d,source:{scene_id:'other'}},{...n('Ada'),source:{scene_id:'other'}}]).records[0];assert.equal(r.decision,null);assert.deepEqual(r.parties_without_recorded_decision_notice,['Ada','Ben']);
});
test('focus and incomplete memory respected',()=>{
 assert.equal(review([c,d],{actors:['Clara']}).total,0);assert.equal(review([c,d],{actors:['Ada']}).total,1);assert.equal(review([c,d],{complete:false}).status,'incomplete_history');
});
