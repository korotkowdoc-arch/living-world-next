import test from 'node:test';
import assert from 'node:assert/strict';
import {informationProvenance,individualMemory} from '../public/core/individual-memory.mjs';
const event=(id,actor,fact,extra={})=>({id,type:'knowledge',knowledge_version:1,topic_id:'topic',actor,fact,status:'believes',channel:'conversation',...extra});
const a=event('a','Ada','The door is open'),b=event('b','Ben','The door is closed',{informant:'Ada'});
const scene=(id,events)=>({id,events});
const record=(e,s)=>({...e,source:{scene_id:s,event_id:e.id}});
const review=(scenes,knowledge,opts={},warnings=[])=>informationProvenance({knowledge,validation_warnings:warnings},scenes,opts);
test('different wording is attributed to the prior informant record, not treated as falsehood',()=>{
 const r=review([scene('s1',[a]),scene('s2',[b])],[record(a,'s1'),record(b,'s2')]).records[0];
 assert.equal(r.usable_wording_variants,2);
 assert.equal(r.attributions[0].review,'different_recorded_wording');
 assert.equal(r.attributions[0].informant_prior_source.event_id,'a');
});
test('later informant knowledge is not retroactively available',()=>{
 const r=review([scene('s1',[b,a])],[record(a,'s1'),record(b,'s1')]).records[0];
 assert.equal(r.attributions[0].review,'prior_informant_record_unverified');
});
test('same-scene earlier matching wording is recognized',()=>{
 const x={...b,fact:a.fact};
 const r=review([scene('s1',[a,x])],[record(a,'s1'),record(x,'s1')]).records[0];
 assert.equal(r.attributions[0].review,'matching_recorded_wording');
});
test('forgotten informant content is unavailable and not reproduced',()=>{
 const x={...a,status:'forgotten',fact:'secret earlier content'};
 const r=review([scene('s1',[x,b])],[record(x,'s1'),record(b,'s1')]).records[0];
 assert.equal(r.attributions[0].review,'prior_informant_content_unavailable');
 assert.equal(r.usable_wording_variants,1);
 assert.ok(!JSON.stringify(r).includes(x.fact));
});
test('foreign branch and rejected informant versions cannot establish provenance',()=>{
 const r=review([scene('s1',[a,b])],[record(a,'foreign'),record(b,'s1')],{},[{scene_id:'s1',event_id:'a'}]).records[0];
 assert.equal(r.holder_count,1);
 assert.equal(r.attributions[0].review,'prior_informant_record_unverified');
});
test('incomplete history suppresses review and focused individual context never transfers knowledge',()=>{
 const scenes=[scene('s1',[a,b])],knowledge=[record(a,'s1'),record(b,'s1')];
 assert.equal(review(scenes,knowledge,{complete:false}).status,'incomplete_history');
 const m=individualMemory({knowledge},scenes,{actors:['Ben']});
 assert.equal(m.actors.length,1);
 assert.equal(m.actors[0].knowledge.records[0].content,b.fact);
 assert.equal(m.information_provenance.records[0].holder_count,2);
});
