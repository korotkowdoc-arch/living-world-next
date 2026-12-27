import test from 'node:test';
import assert from 'node:assert/strict';
import {generationalReview} from '../public/core/family-goals.mjs';
const source={scene_id:'s1',event_id:'e'};
const scenes=[{id:'s1',world_time:'2000-01-01 10:00'}];
const bond=(actor,counterparty,status='active',src=source)=>({dynamics_version:1,dynamics_kind:'bond',bond_type:'parenthood',actor,counterparty,status,record_id:actor+'-'+counterparty,source:src});
const birth={player_life_version:1,life_kind:'child_birth',actor:'Child',born_on:'1990-06-01',status:'recorded',record_id:'b',source};
const projection={worldFacts:[bond('Grandparent','Parent'),bond('Parent','Child'),birth],people:[]};
const review=(p=projection,opts={})=>generationalReview(p,scenes,{actors:['Child'],clock:'2000-01-01',target:'2002-06-01',...opts});
test('explicit parenthood connects two generations and calendar age without automatic transitions',()=>{
 const r=review().families[0];
 assert.equal(r.parents.records[0].name,'Parent');
 assert.equal(r.grandparent_paths.records[0].name,'Grandparent');
 assert.equal(r.grandparent_paths.records[0].via,'Parent');
 assert.equal(r.age_years,9);
 assert.equal(r.target_age_years,12);
 assert.equal(r.calendar_birthdays_crossed,3);
 assert.equal(r.life_transitions.total,0);
});
test('marriage and unrelated branch parenthood do not establish lineage',()=>{
 const p={worldFacts:[{...bond('Other','Child'),bond_type:'marriage'},bond('Foreign','Child','active',{scene_id:'other'})]};
 assert.equal(review(p).families[0].parents.total,0);
});
test('incomplete history suppresses review',()=>{
 assert.equal(review(projection,{complete:false}).status,'incomplete_history');
 assert.equal(review(projection,{complete:false}).families.length,0);
});
test('conflicting birth sources do not yield a guessed age',()=>{
 const p={...projection,people:[{name:'Child',state_fields:[{field:'birth_date',value:'1991-06-01',source}]}]};
 const r=review(p).families[0];
 assert.equal(r.birth_date_conflict,true);
 assert.equal(r.age_years,null);
});
test('estate record does not create death or inheritance transfer',()=>{
 const p={worldFacts:[...projection.worldFacts,{wealth_version:1,wealth_kind:'estate_case',record_id:'estate',decedent:'Child',actor:'Executor',status:'opened',source}]};
 const r=review(p).families[0];
 assert.equal(r.estate_cases.records[0].executor,'Executor');
 assert.equal(r.life_transitions.total,0);
 assert.equal(r.death,undefined);
});
test('recorded milestones remain separate from calendar birthdays',()=>{
 const p={worldFacts:[...projection.worldFacts,{player_life_version:1,life_kind:'child_milestone',child_id:'b',record_id:'m',title:'School enrollment',category:'education',occurred_on:'1997-09-01',status:'recorded',source}]};
 const r=review(p).families[0];
 assert.equal(r.milestones.total,1);
 assert.equal(r.calendar_birthdays_crossed,3);
});
