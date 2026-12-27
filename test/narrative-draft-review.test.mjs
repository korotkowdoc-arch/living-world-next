import test from 'node:test';
import assert from 'node:assert/strict';
import {narrativeDraftReview,reviewSceneDraft} from '../public/core/scene-draft.mjs';
test('consecutive duplicate chapter headings are flagged across blank lines',()=>{
 const r=narrativeDraftReview('## Глава I\n\n## Глава I\n\nНачался новый день.');
 assert.equal(r.findings[0].code,'duplicate_heading');
 assert.equal(r.findings[0].line,3);
});
test('separate chapters with the same heading are not treated as adjacent duplicates',()=>{
 assert.equal(narrativeDraftReview('## Глава I\nТекст главы.\n## Глава I\nДругой текст.').findings.length,0);
});
test('recent repeated endings identify their source scene',()=>{
 const tail='Впереди их ждало нечто совершенно неизвестное.';
 const r=narrativeDraftReview('Новый день.\n'+tail,[{id:'old',body:'Вчера.\n'+tail}]);
 assert.ok(r.findings.some(x=>x.code==='repeated_recent_ending'&&x.source_scene_id==='old'));
});
test('repeated literary markers are advisory only',()=>{
 const r=narrativeDraftReview('Давай просто поговорим. Давай просто поговорим. Давай просто поговорим.');
 assert.ok(r.findings.some(x=>x.code==='repeated_literary_marker'));
 assert.match(r.policy,/Never auto-rewrite or reject/);
});
test('draft review reports duplicate heading without rejecting valid prose or saving',()=>{
 const r=reviewSceneDraft({complete:true,scenes:[]},{body:'## Глава I\n\n## Глава I\n\nНачался новый день.',events:[]});
 assert.equal(r.ok,true);
 assert.equal(r.saved,false);
 assert.equal(r.canonical,false);
 assert.ok(r.narrative_review.findings.some(x=>x.code==='duplicate_heading'));
});
