import test from 'node:test';
import assert from 'node:assert/strict';
import {civilizationReview} from '../public/core/civilization-review.mjs';
const source={scene_id:'s1',event_id:'e'};
const enterprise={dynamics_version:1,dynamics_kind:'enterprise',record_id:'e',actor:'Ada',status:'operating',source};
const order=(key,extra={})=>({dynamics_version:1,dynamics_kind:'production_order',key,actor:'Ada',enterprise_id:'e',status:'planned',title:'Order',due_at:'2000-01-03',stock_lines:[{product_id:'wood',unit:'kg',quantity:-6},{product_id:'chair',unit:'piece',quantity:1}],source,...extra});
const stock={holder:'Ada',product_id:'wood',unit:'kg',known:true,quantity:10,source};
const view=(rows,stocks=[stock])=>civilizationReview({worldFacts:[enterprise,...rows],stock:stocks},[],{clock:'2000-01-03 08:00',until:'2000-01-03 18:00'}).production_capacity;
test('two affordable production orders compete for the same material',()=>{
 const r=view([order('a'),order('b')]).records[0];
 assert.equal(r.required_review_quantity,12);
 assert.equal(r.recorded_quantity,10);
 assert.equal(r.possible_shortfall,2);
 assert.equal(r.order_count,2);
 assert.equal(r.certainty,'production_input_review_not_reservation');
});
test('completed cancelled and later orders are excluded',()=>{
 const r=view([order('a'),order('b',{status:'completed'}),order('c',{status:'cancelled'}),order('d',{due_at:'2000-01-04'})]).records[0];
 assert.equal(r.order_count,1);
});
test('future outputs are not stock and unknown stock stays unknown',()=>{
 const r=view([order('a')],[]);
 assert.equal(r.total,1);
 assert.equal(r.records[0].product_id,'wood');
 assert.equal(r.records[0].recorded_quantity,null);
 assert.equal(r.records[0].possible_shortfall,null);
});
test('holders and units are independent',()=>{
 const r=view([order('a'),order('b',{actor:'Ben'}),order('c',{stock_lines:[{product_id:'wood',unit:'piece',quantity:-1}]})]);
 assert.equal(r.total,3);
 assert.equal(r.records.find(x=>x.holder==='Ben').recorded_quantity,null);
 assert.equal(r.records.find(x=>x.unit==='piece').recorded_quantity,null);
});
test('undated orders and nonmatching enterprise authority require review',()=>{
 const r=view([order('a',{due_at:null,enterprise_id:'missing'})]).records[0];
 assert.equal(r.undated_order_count,1);
 assert.equal(r.enterprise_review_count,1);
});
test('duplicate orders and unsafe quantities are handled conservatively',()=>{
 assert.equal(view([order('a'),order('a')]).records[0].required_review_quantity,6);
 const r=view([order('a',{stock_lines:[{product_id:'wood',unit:'kg',quantity:-Number.MAX_SAFE_INTEGER}]}),order('b')]).records[0];
 assert.equal(r.required_review_quantity,null);
 assert.equal(r.possible_shortfall,null);
});
