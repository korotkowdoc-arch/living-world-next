import test from 'node:test';
import assert from 'node:assert/strict';
import {narrationCost,narrationPreflight} from '../worker/narration-cost.mjs';
const rates={input:2000000,output:8000000,cachedInput:500000};
test('cached tokens counted once',()=>assert.equal(narrationCost({inputTokens:1000,cachedInputTokens:500,outputTokens:100},rates),2050));
test('round up fractional microdollar',()=>assert.equal(narrationCost({inputTokens:1,outputTokens:0},{input:1,output:0}),1));
test('invalid usage rejected',()=>{for(const inputTokens of [-1,NaN,1.5,Infinity])assert.throws(()=>narrationCost({inputTokens,outputTokens:0},rates));assert.throws(()=>narrationCost({inputTokens:1,cachedInputTokens:2,outputTokens:0},rates));});
test('preflight includes reservations',()=>{const p={inputTokenUpperBound:1000,maxOutputTokens:100,spentMicros:100,reservedMicros:100,limitMicros:3000};assert.equal(narrationPreflight(p,rates).allowed,true);assert.equal(narrationPreflight({...p,limitMicros:2999},rates).allowed,false);});
test('missing rate fails closed',()=>assert.throws(()=>narrationCost({inputTokens:1,outputTokens:1},{input:1})));
