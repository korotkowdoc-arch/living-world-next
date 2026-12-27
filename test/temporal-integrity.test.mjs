import test from 'node:test';
import assert from 'node:assert/strict';
import {temporalAppendReview,recordedWorldAgenda} from '../public/core/world-time.mjs';
import {reviewSceneDraft} from '../public/core/scene-draft.mjs';
const s=(id,world_time)=>({id,world_time,body:'A saved scene.',events:[]});
const history=[s('a','2000-01-03 08:15'),s('b','2000-01-03 08:40')];
test('backward minute and earlier day are rejected',()=>{
 for(const t of ['2000-01-03 08:00','2000-01-02 23:59','2000-01-02'])assert.equal(temporalAppendReview(history,t).ok,false,t);
});
test('equal time, later minute and forward day are valid',()=>{
 for(const t of ['2000-01-03T08:40','2000-01-03 08:41','2000-01-04'])assert.equal(temporalAppendReview(history,t).ok,true,t);
});
test('undated and day-only scenes do not erase a known same-day minute',()=>{
 const rows=[...history,s('c',null),s('d','2000-01-03')];
 assert.equal(temporalAppendReview(rows,'2000-01-03 08:39').ok,false);
 assert.equal(temporalAppendReview(rows,'2000-01-03 08:41').ok,true);
});
test('same-day unknown precision does not invent midnight',()=>{
 assert.equal(temporalAppendReview(history,'2000-01-03').ok,true);
 assert.equal(temporalAppendReview([s('a','2000-01-03')],'2000-01-03 01:00').ok,true);
 assert.equal(recordedWorldAgenda([...history,s('c','2000-01-03')]).chronology_to_review.length,0);
});
test('incomplete ancestry cannot authorize a new exact date',()=>{
 assert.equal(temporalAppendReview(history,'2000-01-04',{complete:false}).ok,false);
 assert.equal(temporalAppendReview([],null,{complete:false}).ok,true);
});
test('legacy history is not rewritten or retroactively rejected',()=>{
 const rows=[s('a','2000-01-04'),s('b','2000-01-03')],before=JSON.stringify(rows);
 assert.equal(recordedWorldAgenda(rows).chronology_to_review.length,1);
 assert.equal(temporalAppendReview(rows,'2000-01-03 12:00').ok,true);
 assert.equal(JSON.stringify(rows),before);
});
test('prose flashback with present metadata is allowed; backdated draft is rejected',()=>{
 const memory={scenes:history,complete:true};
 const body='She remembered yesterday, then looked at the clock.';
 assert.equal(reviewSceneDraft(memory,{body,events:[],world_time:'2000-01-03 08:40'}).ok,true);
 const r=reviewSceneDraft(memory,{body,events:[],world_time:'2000-01-03 08:00'});
 assert.equal(r.ok,false);assert.equal(r.saved,false);assert.equal(r.temporal_review.ok,false);
});
