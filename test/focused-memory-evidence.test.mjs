import test from 'node:test';
import assert from 'node:assert/strict';
import {focusedMemoryNotes} from '../public/core/memory-notes.mjs';
const row=(scene_id,note_key,summary,kind='action',actors=['Harry'])=>({scene_id,note_key,note:{kind,actors,summary,quote:'Exact source quote'}});
const group=(actor,rows)=>({actor,status:'available',rows});
test('focused context groups repeated evidence but retains distinct interpretations',()=>{
 const r=focusedMemoryNotes([group('Harry',[row('s','a','First interpretation'),row('s','b','Second interpretation'),row('s','c','First interpretation')])]);
 assert.equal(r.notes.length,1);
 assert.equal(r.grouped_duplicate_count,2);
 assert.equal(r.notes[0].alternative_count,1);
 assert.equal(r.notes[0].alternative_summaries[0].note_key,'b');
 assert.equal(r.omitted,0);
 assert.equal(r.canonical,false);
});
test('different scenes, kinds and actor scopes remain independent',()=>{
 const r=focusedMemoryNotes([group('Harry',[row('s','a','Same'),row('t','b','Same'),row('s','c','Same','claim'),row('s','d','Same','action',['Hermione'])])]);
 assert.equal(r.notes.length,4);
 assert.equal(r.grouped_duplicate_count,0);
});
test('round robin fairness and grouped omissions survive a small note budget',()=>{
 const r=focusedMemoryNotes([group('Harry',[row('s','a','A'),row('s','b','B'),row('t','c','C')]),group('Hermione',[row('u','d','D','action',['Hermione'])])],{maxNotes:2});
 assert.deepEqual(r.notes.map(n=>n.note_key),['a','d']);
 assert.equal(r.omitted,1);
});
test('same row returned for multiple actors is not a second record',()=>{
 const a=row('s','a','A','action',['Harry','Hermione']);
 const r=focusedMemoryNotes([group('Harry',[a]),group('Hermione',[a])]);
 assert.equal(r.matching_note_count,1);
 assert.equal(r.grouped_duplicate_count,0);
});
test('partial retrieval remains explicit',()=>{
 const r=focusedMemoryNotes([group('Harry',[row('s','a','A')]),{actor:'Hermione',status:'unavailable'}]);
 assert.equal(r.status,'partial');
 assert.equal(r.notes.length,1);
});
