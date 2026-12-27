import test from 'node:test';
import assert from 'node:assert/strict';
import {historicalSourceRecovery,sceneMemoryRecall} from '../public/core/scene-memory-routing.mjs';
const scene=(id,body,events=[])=>({id,body,events});
test('unstructured scenes are searchable with exact original offsets',()=>{
 const s=scene('s1','Ранее Гермиона нашла письмо.');
 const r=historicalSourceRecovery([s],{},{queries:['гермиона']});
 assert.equal(r.records[0].excerpt,s.body.slice(r.records[0].start,r.records[0].end));
 assert.equal(r.records[0].event_count,0);
 assert.equal(r.canonical,false);
});
test('query punctuation is literal, not a regular expression',()=>{
 const r=historicalSourceRecovery([scene('a','Item (A+B).'),scene('b','Item AAB.')],{},{queries:['(A+B)']});
 assert.equal(r.total_matching,1);assert.equal(r.records[0].scene_id,'a');
});
test('distinct scenes with repeated text remain distinct',()=>{
 const r=historicalSourceRecovery([scene('a','Ada found a letter'),scene('b','Ada found a letter')],{},{actors:['Ada']});
 assert.equal(r.total_matching,2);assert.equal(r.records[0].scene_id,'b');
});
test('rejected scenes and unavailable bodies are reported conservatively',()=>{
 const r=historicalSourceRecovery([scene('a','Ada'),{id:'b'}],{validation_warnings:[{scene_id:'a'}]},{actors:['Ada']});
 assert.equal(r.status,'partial');assert.equal(r.unavailable_bodies,1);assert.equal(r.total_matching,0);
});
test('rank multiple literal matches and bound returned records',()=>{
 const r=historicalSourceRecovery([scene('a','Ada found a letter'),scene('b','Ada')],{},{actors:['Ada'],queries:['letter'],limit:1});
 assert.equal(r.records[0].scene_id,'a');assert.equal(r.omitted,1);
});
test('existing scene memory recall exposes historical hints without creating events',()=>{
 const s=scene('a','Ada wrote a letter');
 const r=sceneMemoryRecall([s],{},{actors:['Ada']});
 assert.equal(r.notes.length,0);assert.equal(r.historical_source_recovery.total_matching,1);assert.equal(s.events.length,0);
});
