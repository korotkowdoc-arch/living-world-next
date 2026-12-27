import test from 'node:test';
import assert from 'node:assert/strict';
import {buildWorldDraft,promptForNarrator,GLOBAL_NARRATOR_RULES,GLOBAL_NARRATOR_RULES_VERSION,globalNarratorGuidance} from '../public/core/world.mjs';
test('every world receives all seven versioned global principles without stored directives',()=>{
 const world=buildWorldDraft('Город будущего на далёкой планете.');
 const prompt=promptForNarrator({world,technicalGuidance:false});
 assert.equal(GLOBAL_NARRATOR_RULES.length,7);
 assert.equal(new Set(GLOBAL_NARRATOR_RULES.map(x=>x.key)).size,7);
 assert.match(prompt,new RegExp('ОБЩИЕ ПРАВИЛА LIVING WORLD NEXT v'+GLOBAL_NARRATOR_RULES_VERSION.replaceAll('.','\\.')));
 for(const rule of GLOBAL_NARRATOR_RULES)assert.ok(prompt.includes(rule.name+': '+rule.text));
 assert.deepEqual(world.directives,[]);
});
test('world-specific active directives retain verbatim text and inactive directives remain excluded',()=>{
 const world=buildWorldDraft('Мир магии и старинных городов.');
 const active='В этом мире магия требует редких материалов.';
 const inactive='Неактивное условие для теста.';
 const prompt=promptForNarrator({world,directives:[{text:active,active:true},{text:inactive,active:false}],technicalGuidance:false});
 assert.ok(prompt.includes(active));
 assert.ok(!prompt.includes(inactive));
 assert.ok(prompt.indexOf(globalNarratorGuidance())<prompt.indexOf(active));
});
test('global rules are immutable defaults, not automatic events',()=>{
 assert.ok(Object.isFrozen(GLOBAL_NARRATOR_RULES));
 assert.ok(GLOBAL_NARRATOR_RULES.every(Object.isFrozen));
 assert.ok(globalNarratorGuidance().includes('канон не переписывается'));
});
