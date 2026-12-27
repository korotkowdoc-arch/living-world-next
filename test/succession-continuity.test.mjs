import test from 'node:test';
import assert from 'node:assert/strict';
import {successionContinuity} from '../public/core/wealth-world.mjs';
const row=(wealth_kind,record_id,extra)=>({id:record_id,type:'world',wealth_version:1,wealth_kind,record_id,key:'wealth:'+wealth_kind+':'+record_id,actor:'Executor',evidence:'Recorded evidence',...extra});
const c=row('estate_case','case',{decedent:'Ada',title:'Estate',authority:'Recorded order',status:'opened'});
const b=row('beneficiary','ben',{case_id:'case',recipient:'Ben',basis:'Recorded designation',status:'named'});
const admin={...c,id:'admin',status:'administering'};
const asset=row('bequest','asset',{case_id:'case',beneficiary_id:'ben',asset_kind:'cash',asset_ref:'part',title:'Cash',amount:10,currency:'G',status:'proposed'});
const scene=(events)=>({id:'s1',events});
const review=(events,projection={},opts={})=>successionContinuity([scene(events)],projection,opts);
test('accepted estate case does not establish death or player succession',()=>{
 const r=review([c,b]).records[0];assert.equal(r.pending_beneficiary_count,1);assert.equal(r.death_status,'not_established_by_estate_records');assert.equal(r.player_succession,'not_selected_by_estate_records');
});
test('outstanding assets remain separate from consent',()=>{
 const r=review([c,b,admin,asset]).records[0];assert.equal(r.outstanding_bequest_count,1);assert.equal(r.bequests.records[0].event_ref,null);
});
test('invalid settlement cannot erase outstanding bequest',()=>{
 const r=review([c,b,admin,asset,{...c,id:'settle',status:'settled'}]).records[0];assert.equal(r.status,'administering');assert.equal(r.outstanding_bequest_count,1);
});
test('separate active affairs are not automatically transferred',()=>{
 const e={actor:'Ada',dynamics_version:1,dynamics_kind:'enterprise',record_id:'shop',status:'operating',source:{scene_id:'s1',event_id:'shop'}};
 const r=review([c],{worldFacts:[e,{...e,record_id:'foreign',source:{scene_id:'other'}}]}).records[0];assert.equal(r.separate_affairs.total,1);assert.equal(r.separate_affairs.records[0].id,'shop');
});
test('focus and incomplete history respected',()=>{
 assert.equal(review([c,b],{},{actors:['Ben']}).total,1);assert.equal(review([c,b],{},{actors:['Clara']}).total,0);assert.equal(review([c],{},{complete:false}).status,'incomplete_history');
});
test('rejected estate records cannot establish proceedings',()=>{
 assert.equal(review([c],{validation_warnings:[{scene_id:'s1',event_id:'case'}]}).total,0);
});
