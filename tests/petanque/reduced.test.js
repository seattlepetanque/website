import test from 'node:test';
import assert from 'node:assert/strict';
import { prefersReducedMotion, resolveReduced } from '../../assets/js/petanque/reduced.js';

test('resolveReduced: the ?debug&reduce override wins over the media flag', () => {
  assert.equal(resolveReduced('1', false), true);
  assert.equal(resolveReduced('1', true), true);
  assert.equal(resolveReduced('0', true), false);
  assert.equal(resolveReduced('0', false), false);
});

test('resolveReduced: no override (null) or another value defers to the media flag', () => {
  assert.equal(resolveReduced(null, true), true);
  assert.equal(resolveReduced(null, false), false);
  assert.equal(resolveReduced('', true), true);
  assert.equal(resolveReduced('yes', false), false);
  assert.equal(resolveReduced(undefined, true), true);
});

test('prefersReducedMotion: no window (node) gives false', () => {
  assert.equal(typeof matchMedia, 'undefined');
  assert.equal(prefersReducedMotion(), false);
});
