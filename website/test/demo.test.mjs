import test from 'node:test';
import assert from 'node:assert/strict';
import {foods, initialEntries, addFood, summarize} from '../demo-model.mjs';

test('the product demonstration starts with an internally consistent diary', () => {
  assert.equal(initialEntries.length, 2);
  assert.equal(summarize(initialEntries).energy, 424);
});

test('a food added to the demo scales nutrients by portion without mutating the original diary', () => {
  const next = addFood(initialEntries, 'banana', 150);
  assert.equal(next.length, 3);
  assert.equal(initialEntries.length, 2);
  assert.equal(next.at(-1).name, foods.banana.name);
  assert.equal(next.at(-1).grams, 150);
  assert.equal(summarize(next).energy, 558);
});

test('invalid or unknown inputs never enter the diary', () => {
  for (const quantity of [NaN, Infinity, 0, -1, 0.25, 1001]) {
    assert.throws(() => addFood(initialEntries, 'banana', quantity), /portion/i);
  }
  assert.throws(() => addFood(initialEntries, 'unknown', 100), /food/i);
  assert.throws(() => addFood(initialEntries, 'toString', 100), /food/i);
});
