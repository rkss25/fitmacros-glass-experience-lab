import test from 'node:test';
import assert from 'node:assert/strict';
import {colors} from '../src/tokens.mjs';
import {buildCss} from '../scripts/build-tokens.mjs';
test('one semantic palette for both themes',()=>{assert.deepEqual(Object.keys(colors.light),Object.keys(colors.dark));for(const theme of ['light','dark'])assert.equal(new Set(['calories','protein','carbs','fats'].map(k=>colors[theme][k])).size,4)});
test('generated CSS resolves palette and reduced-motion overrides',()=>{const css=buildCss();assert.ok(css.includes(colors.dark.accent));assert.ok(css.includes('prefers-reduced-motion:reduce'));});
