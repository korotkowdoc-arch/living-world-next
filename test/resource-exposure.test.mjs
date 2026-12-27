import test from 'node:test';
import assert from 'node:assert/strict';
import {civilizationReview} from '../public/core/civilization-review.mjs';
const source={scene_id:'s1',event_id:'e'};
const share=(key,extra={})=>({player_life_version:1,life_kind:'expense_share',key,actor:'Ada',host:'Ben',currency:'G',amount:60,status:'accepted',due_at:'2000-01-03',source,...extra});
const view=(rows,balances=[{actor:'Ada',currency:'G',known:true,balance:100,source}])=>civilizationReview({worldFacts:rows,balances},[],{clock:'2000-01-03 08:00',until:'2000-01-03 18:00'}).resource_exposure;
test('individually affordable shares can jointly exceed available funds',()=>{
 const r=view([share('a'),share('b')]).records[0];
 assert.equal(r.accepted_share_review_amount,120);
 assert.equal(r.combined_review_amount,120);
 assert.equal(r.possible_shortfall,20);
 assert.equal(r.certainty,'combined_review_not_debt_or_transfer');
});
test('proposed paid cancelled and future shares are excluded',()=>{
 const r=view([share('a'),share('b',{status:'proposed'}),share('c',{status:'paid'}),share('d',{status:'cancelled'}),share('e',{due_at:'2000-01-04'})]).records[0];
 assert.equal(r.share_count,1);
});
test('separate people and currencies are never pooled',()=>{
 const r=view([share('a'),share('b',{currency:'USD'}),share('c',{actor:'Clara'})]);
 assert.equal(r.total,3);
 assert.equal(r.records.find(x=>x.actor==='Ada'&&x.currency==='G').possible_shortfall,0);
 assert.equal(r.records.find(x=>x.currency==='USD').recorded_balance,null);
});
test('unknown funds are not zero',()=>{
 const r=view([share('a')],[]).records[0];
 assert.equal(r.recorded_balance,null);
 assert.equal(r.possible_shortfall,null);
});
test('duplicate share keys are counted once',()=>{
 assert.equal(view([share('a'),share('a')]).records[0].combined_review_amount,60);
});
test('unsafe aggregate is unknown rather than rounded',()=>{
 const r=view([share('a',{amount:Number.MAX_SAFE_INTEGER}),share('b')]).records[0];
 assert.equal(r.combined_review_amount,null);
 assert.equal(r.possible_shortfall,null);
});
