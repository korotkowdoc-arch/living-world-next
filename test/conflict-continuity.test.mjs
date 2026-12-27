import test from 'node:test';
import assert from 'node:assert/strict';
import {conflictContinuity} from '../public/core/story-drivers.mjs';
const source={scene_id:'s1',event_id:'e'};
const hostile={a:'Ada',b:'Ben',stance:'hostile',source};
const episode=(id,kind,actors=['Ada','Ben'])=>({id,type:'world',interaction_version:1,interaction_kind:kind,actors,description:kind});
const scene=(id,events=[])=>({id,events});
const accepted=(s,e)=>({source:{scene_id:s,event_id:e.id}});
const review=(p={},scenes=[scene('s1')],opts={})=>conflictContinuity(p,scenes,[],opts);
test('opposing attitudes remain independent during recorded cooperation',()=>{
 const e=episode('co','cooperation');
 const r=review({relationships:[hostile,{a:'Ben',b:'Ada',stance:'respect',source}],relationship_history:[accepted('s1',e)]},[scene('s1',[e])]).records[0];
 assert.equal(r.attitudes.find(x=>x.from==='Ada').stance,'hostile');
 assert.equal(r.attitudes.find(x=>x.from==='Ben').stance,'respect');
 assert.equal(r.episodes[0].kind,'cooperation');
});
test('historical conflict is retained without asserting current hostility',()=>{
 const e=episode('c','conflict');
 const r=review({relationship_history:[accepted('s1',e)]},[scene('s1',[e])]).records[0];
 assert.equal(r.episode_count,1);
 assert.equal(r.attitudes.length,0);
});
test('unaccepted episode and foreign branch attitudes are excluded',()=>{
 const e=episode('c','conflict');
 assert.equal(review({relationships:[{...hostile,source:{scene_id:'other'}}]},[scene('s1',[e])]).total,0);
});
test('contest and attributed consequence are distinct records',()=>{
 const r=review({worldFacts:[{dynamics_version:1,dynamics_kind:'contest',actors:['Ada','Ben'],status:'open',record_id:'contest',source},{consequence_version:1,actor:'Ada',responsible:'Ben',status:'contested',record_id:'effect',source}]}).records[0];
 assert.equal(r.contests[0].kind,'contest');
 assert.equal(r.consequences[0].certainty,'recorded_attribution_not_proof_of_guilt');
});
test('incomplete history suppresses review and focus excludes unrelated pairs',()=>{
 assert.equal(review({relationships:[hostile]},[scene('s1')],{complete:false}).status,'incomplete_history');
 assert.equal(review({relationships:[hostile]},[scene('s1')],{actors:['Clara']}).total,0);
});
test('episode suffix is bounded with accurate total',()=>{
 const events=Array.from({length:9},(_,i)=>episode('c'+i,'conflict'));
 const r=review({relationship_history:events.map(e=>accepted('s1',e))},[scene('s1',events)]).records[0];
 assert.equal(r.episode_count,9);
 assert.equal(r.episodes.length,6);
 assert.equal(r.omitted_episodes,3);
 assert.equal(r.episodes[0].source.event_id,'c8');
});
