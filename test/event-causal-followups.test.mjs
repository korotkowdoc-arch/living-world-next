import test from 'node:test';
import assert from 'node:assert/strict';
import {causalMemory} from '../public/core/causal-memory.mjs';

const scenes=[{id:'s1',world_time:'2000-01-01 10:00',events:[]},{id:'s2',world_time:'2000-01-02 10:00',events:[]}];
const source=(scene_id='s1')=>({scene_id,event_id:'event'});
const incident={key:'incident:a',actor:'Ada',description:'Original incident',source:source()};
const consequence=(status='active',scene='s2')=>({key:'consequence:b',record_id:'b',consequence_version:1,consequence_kind:'social',actor:'Ben',description:'Unresolved effect',status,source:source(scene)});
const link=(status='established',extra={})=>({key:'growth:cause:l',growth_version:1,growth_kind:'cause',from_key:incident.key,to_key:'consequence:b',status,description:'Recorded cause',source:source('s2'),...extra});
const view=(records,opts={})=>causalMemory({worldFacts:records},scenes,opts).downstream_reviews;

test('established outgoing link exposes open consequence with original sources',()=>{
 const r=view([incident,consequence(),link()],{keys:[incident.key]});
 assert.equal(r.status,'review_only');
 assert.equal(r.total,1);
 assert.equal(r.records[0].from.key,incident.key);
 assert.equal(r.records[0].to.key,'consequence:b');
 assert.equal(r.records[0].source.scene_id,'s2');
 assert.equal(r.records[0].review,'recorded_followup_not_performed');
});
test('claimed or disputed causal links do not produce downstream reviews',()=>{
 for(const status of ['claimed','disputed'])assert.equal(view([incident,consequence(),link(status)]).total,0);
});
test('closed consequences do not generate open follow-ups',()=>{
 assert.equal(view([incident,consequence('resolved'),link()]).total,0);
});
test('incoming links do not become outgoing links in focused review',()=>{
 assert.equal(view([incident,consequence(),link()],{keys:['consequence:b']}).total,0);
});
test('incomplete history suppresses downstream inference',()=>{
 const r=view([incident,consequence(),link()],{complete:false});
 assert.equal(r.status,'incomplete_history');
 assert.equal(r.total,0);
});
test('foreign branch records or links are excluded',()=>{
 assert.equal(view([incident,consequence('active','other'),link()]).total,0);
 assert.equal(view([incident,consequence(),link('established',{source:source('other')})]).total,0);
});
test('bounded review preserves omission count',()=>{
 const r=view([incident,consequence(),link()],{maxChars:10});
 assert.equal(r.total,1);
 assert.equal(r.records.length,0);
 assert.equal(r.omitted,1);
});
