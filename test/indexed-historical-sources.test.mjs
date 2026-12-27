import test from 'node:test';
import assert from 'node:assert/strict';
import {indexedHistoricalSources} from '../public/core/scene-context.mjs';
const scenes=[{id:'a'},{id:'b'},{id:'c'}];
const hit=(scene_id,snippet='Original source')=>({scene_id,snippet});
test('indexed source recovery works without downloading scene bodies',()=>{
 const r=indexedHistoricalSources([{query:'Ada',rows:[hit('a')]}],scenes);
 assert.equal(r.status,'indexed_search');assert.equal(r.records[0].scene_id,'a');assert.equal(r.canonical,false);
});
test('foreign branch and malformed source rows are excluded',()=>{
 const r=indexedHistoricalSources([{query:'Ada',rows:[hit('other'),{scene_id:'b'},hit('a')]}],scenes);
 assert.equal(r.excluded_hits,2);assert.equal(r.status,'partial');assert.equal(r.total_matching,1);
});
test('same scene matched by multiple queries ranks first',()=>{
 const r=indexedHistoricalSources([{query:'Ada',rows:[hit('c'),hit('a')]},{query:'letter',rows:[hit('a')]}],scenes);
 assert.equal(r.records[0].scene_id,'a');assert.deepEqual(r.records[0].matched_terms,['Ada','letter']);assert.equal(r.total_matching,2);
});
test('failure is not reported as absence of matches',()=>{
 assert.equal(indexedHistoricalSources([{query:'Ada',rows:null}],scenes).status,'unavailable');
 const r=indexedHistoricalSources([{query:'Ada',rows:null},{query:'Ben',rows:[hit('b')]}],scenes);
 assert.equal(r.status,'partial');assert.equal(r.queries_failed,1);assert.equal(r.more_may_exist,true);
});
test('truncated pages and output omissions are explicit',()=>{
 const r=indexedHistoricalSources([{query:'Ada',rows:[hit('a'),hit('b'),hit('c')]}],scenes,{pageSize:3,limit:1});
 assert.equal(r.possibly_truncated_queries,1);assert.equal(r.more_may_exist,true);assert.equal(r.omitted,2);
});
test('incomplete ancestry and absent search terms are distinguished',()=>{
 assert.equal(indexedHistoricalSources([],scenes).status,'not_requested');
 assert.equal(indexedHistoricalSources([{query:'Ada',rows:[]}],scenes,{complete:false}).status,'partial');
});
