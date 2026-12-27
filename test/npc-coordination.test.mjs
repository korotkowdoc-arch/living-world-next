import test from 'node:test';
import assert from 'node:assert/strict';
import {npcInitiativeView} from '../public/core/npc-initiatives.mjs';
const candidate=(key,extra={})=>({kind:'intention',key,actors:['NPC'],title:key,status:'active',source:{scene_id:'s'},...extra});
const view=(rows,opts={})=>npcInitiativeView(rows,{player:'Player',scenes:[{id:'s'}],...opts});
test('due obligation with an obstacle remains urgent but requires constraint review',()=>{
 const r=view([candidate('a',{timing:'reached_requires_story',checks:[{kind:'recorded_obstacle'}]})]);
 assert.equal(r.initiatives[0].coordination.urgency,'due_review');
 assert.equal(r.initiatives[0].coordination.readiness,'constraints_require_review');
 assert.equal(r.coordination_summary.constrained_candidates,1);
});
test('omitted checks prevent a candidate being presented as unconstrained',()=>{
 const r=view([candidate('a',{checks_omitted:1})]);
 assert.equal(r.initiatives[0].coordination.readiness,'constraints_require_review');
});
test('player involvement is recognized from shared interest context',()=>{
 const r=view([candidate('a',{kind:'shared_interest',long_life:{other:'Player'}})]);
 assert.equal(r.initiatives[0].player_involved,true);
 assert.equal(r.initiatives[0].coordination.can_consider_independently,false);
 assert.equal(r.initiatives[0].coordination.readiness,'player_participation_requires_choice');
});
test('future candidate stays a forecast',()=>{
 const r=view([candidate('a',{kind:'appointment',timing:'future',review_at:'2000-01-02 10:00'})]);
 assert.equal(r.initiatives[0].coordination.readiness,'future_only');
});
test('urgent reviews omitted by shortlist limit are counted',()=>{
 const r=view(['a','b','c'].map(key=>candidate(key,{timing:'reached_requires_story'})),{settings:{agency:'low',events:'low'}});
 assert.equal(r.initiatives.length,1);
 assert.equal(r.coordination_summary.due_reviews,3);
 assert.equal(r.coordination_summary.due_reviews_omitted,2);
});
test('protected player plans never enter NPC shortlist',()=>{
 const r=view([candidate('a',{actors:['Player','NPC']})]);
 assert.equal(r.initiatives.length,0);
 assert.equal(r.coordination_summary.total_candidates,0);
});
