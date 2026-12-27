import test from 'node:test';
import assert from 'node:assert/strict';
import {civilizationReview} from '../public/core/civilization-review.mjs';
const source={scene_id:'s1',event_id:'e'};
const routine=(extra={})=>({world_record_version:1,record_kind:'routine',record_id:'r',key:'routine:r',actor:'Ada',activity:'Work',place:'Office',status:'active',weekdays:[1],start:'09:00',end:'17:00',source,...extra});
const appointment=(extra={})=>({player_life_version:1,life_kind:'appointment',key:'player-life:appointment:a',participants:['Ada'],title:'Meeting',place:'Elsewhere',status:'confirmed',starts_at:'2000-01-03 10:00',ends_at:'2000-01-03 11:00',source,...extra});
const review=(rows,opts={})=>civilizationReview({worldFacts:rows},[],{clock:'2000-01-03 08:00',until:'2000-01-03 18:00',...opts});
test('recurring routine overlaps an explicit appointment',()=>{
 const r=review([routine(),appointment()]);
 assert.equal(r.schedule_conflicts.total,1);
 const x=r.schedule_conflicts.records[0];
 assert.equal(x.first.kind,'routine');
 assert.equal(x.second.kind,'appointment');
 assert.equal(x.overlap_minutes,60);
 assert.equal(x.certainty,'overlapping_recorded_windows_not_attendance');
});
test('overnight routine starts on previous recorded weekday',()=>{
 const r=review([routine({weekdays:[7],start:'22:00',end:'06:00'}),appointment({starts_at:'2000-01-03 01:00',ends_at:'2000-01-03 02:00'})],{clock:'2000-01-03 00:00',until:'2000-01-03 07:00'});
 assert.equal(r.schedule_conflicts.total,1);
 assert.equal(r.schedule_conflicts.records[0].first.starts_at,'2000-01-02 22:00');
});
test('paused, ended and wrong-weekday routines do not conflict',()=>{
 for(const patch of [{status:'paused'},{status:'ended'},{weekdays:[2]}])assert.equal(review([routine(patch),appointment()]).schedule_conflicts.total,0);
});
test('touching windows do not overlap and unrelated actors stay independent',()=>{
 assert.equal(review([routine({end:'10:00'}),appointment()]).schedule_conflicts.total,0);
 assert.equal(review([routine({actor:'Ben'}),appointment()]).schedule_conflicts.total,0);
});
test('pending player choice prevents coordination forecast',()=>{
 assert.equal(review([routine(),appointment()],{pending:true}).status,'player_choice_pending');
});
test('long direct review reports bounded routine horizon',()=>{
 assert.equal(review([routine()],{until:'2000-03-03 18:00'}).routine_review_truncated,true);
});
