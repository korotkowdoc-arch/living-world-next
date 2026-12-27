import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareStoryTurn} from '../public/core/story-turn.mjs';
test('integrated narrator reviews preserve inputs and do not perform events',()=>{
 const scenes=[{id:'s1',world_time:'2000-01-03 08:00',body:'Ada met Ben at the library.',events:[]}];
 const projection={worldFacts:[],relationships:[],knowledge:[],people:[],balances:[],stock:[]};
 const before=JSON.stringify({scenes,projection});
 const r=prepareStoryTurn(scenes,projection,[],{actors:['Ada'],complete:true});
 for(const key of ['social_network_review','conflict_continuity','health_continuity','justice_enforcement','succession_continuity'])assert.equal(r[key].status,'review_only',key);
 assert.equal(r.individual_memory.information_provenance.status,'review_only');
 assert.equal(r.scene_memory_recall.historical_source_recovery.total_matching,1);
 assert.equal(r.civilization_review.status,'review_only');
 for(const key of ['schedule_conflicts','resource_exposure','production_capacity'])assert.equal(r.civilization_review[key].total,0,key);
 assert.equal(JSON.stringify({scenes,projection}),before);
});
test('incomplete ancestry does not produce authoritative review',()=>{
 const r=prepareStoryTurn([],{},[],{actors:['Ada'],complete:false});
 for(const key of ['social_network_review','conflict_continuity','health_continuity','justice_enforcement','succession_continuity'])assert.equal(r[key].status,'incomplete_history',key);
 assert.equal(r.individual_memory.information_provenance.status,'incomplete_history');
 assert.equal(r.scene_memory_recall.historical_source_recovery.status,'partial');
 assert.equal(r.civilization_review.status,'unavailable');
});
