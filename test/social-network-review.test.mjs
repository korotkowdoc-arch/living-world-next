import test from 'node:test';
import assert from 'node:assert/strict';
import {socialNetworkReview} from '../public/core/social-world.mjs';
const source={scene_id:'s1',event_id:'e'};
const scenes=[{id:'s1'}];
const group=(id,extra={})=>({social_record_version:1,social_kind:'group',record_id:id,name:id,status:'active',source,...extra});
const member=(id,actor,extra={})=>({social_record_version:1,social_kind:'membership',group_id:id,actor,status:'member',source,...extra});
const relationship=(a,b,stance,extra={})=>({a,b,stance,source,...extra});
const rows=[group('club'),member('club','Ada'),member('club','Ben')];
const review=(worldFacts=rows,relationships=[],opts={})=>socialNetworkReview({worldFacts,relationships},scenes,{actors:['Ada'],...opts});
test('shared membership supplies contact hints without inventing a relationship',()=>{
 const c=review().circles[0].contacts[0];
 assert.equal(c.name,'Ben');
 assert.equal(c.certainty,'shared_membership_not_contact');
 assert.equal(c.own_attitude,null);
 assert.equal(c.incoming_attitude,null);
});
test('opposite directional attitudes remain distinct',()=>{
 const c=review(rows,[relationship('Ada','Ben','friends'),relationship('Ben','Ada','hostile')]).circles[0].contacts[0];
 assert.equal(c.own_attitude.stance,'friends');
 assert.equal(c.incoming_attitude.stance,'hostile');
});
test('inactive groups and conflicting memberships do not supply contacts',()=>{
 assert.equal(review([group('club',{status:'disbanded'}),...rows.slice(1)]).circles[0].contact_count,0);
 assert.equal(review([...rows,member('club','Ben',{status:'left'})]).circles[0].contact_count,0);
});
test('foreign branch evidence is excluded',()=>{
 const c=review(rows,[relationship('Ada','Ben','friends',{source:{scene_id:'other'}})]).circles[0].contacts[0];
 assert.equal(c.own_attitude,null);
 assert.equal(review([rows[0],rows[1],member('club','Ben',{source:{scene_id:'other'}})]).circles[0].contact_count,0);
});
test('multiple groups count one person with multiple independent sources',()=>{
 const c=review([...rows,group('class'),member('class','Ada'),member('class','Ben')]).circles[0];
 assert.equal(c.contact_count,1);
 assert.equal(c.contacts[0].shared_group_count,2);
});
test('incomplete history suppresses review and long lists report omissions',()=>{
 assert.equal(review(rows,[],{complete:false}).status,'incomplete_history');
 const c=review([...rows,...Array.from({length:10},(_,i)=>member('club','Peer'+i))]).circles[0];
 assert.equal(c.contact_count,11);
 assert.equal(c.contacts.length,8);
 assert.equal(c.omitted_contacts,3);
});
