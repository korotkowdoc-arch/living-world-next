import test from 'node:test';
import assert from 'node:assert/strict';
import {healthContinuity} from '../public/core/consequences.mjs';
const source={scene_id:'s1',event_id:'e'};
const injury={actor:'Ada',record_id:'i',consequence_version:1,consequence_kind:'physical',status:'active',description:'Injury',source};
const episode={actor:'Ada',record_id:'h',player_life_version:1,life_kind:'health_episode',status:'resolved',source};
const review=(worldFacts,opts={})=>healthContinuity({worldFacts},[{id:'s1'}],opts);
test('resolved episode does not erase independent physical consequence',()=>{
 const r=review([injury,episode]).records[0];assert.equal(r.record_count,2);assert.equal(r.open_review_count,1);
});
test('foreign branch and nonphysical consequences excluded',()=>{
 assert.equal(review([{...injury,source:{scene_id:'other'}},{...injury,consequence_kind:'social'}]).total,0);
});
test('health transition remains distinct from injury',()=>{
 const r=review([injury,{actor:'Ada',dynamics_version:1,dynamics_kind:'life_transition',transition_kind:'health',status:'planned',source}]).records[0];assert.equal(r.records[0].kind,'health_transition');
});
test('focus and incomplete history respected',()=>{
 assert.equal(review([injury],{actors:['Ben']}).total,0);assert.equal(review([injury],{complete:false}).status,'incomplete_history');
});
test('bounded records preserve counts',()=>{
 const r=review(Array.from({length:10},(_,i)=>({...injury,record_id:String(i)}))).records[0];assert.equal(r.records.length,8);assert.equal(r.omitted_records,2);assert.equal(r.open_review_count,10);
});
