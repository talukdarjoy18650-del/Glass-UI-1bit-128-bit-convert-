import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextTheme, isValidTheme, resolveInitialTheme } from './theme';

test('isValidTheme accepts only light and dark strings', () => {
  assert.equal(isValidTheme('light'), true);
  assert.equal(isValidTheme('dark'), true);
  assert.equal(isValidTheme('system'), false);
  assert.equal(isValidTheme(''), false);
  assert.equal(isValidTheme(null), false);
});

test('resolveInitialTheme honors valid stored preference over system preference', () => {
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
});

test('resolveInitialTheme falls back to system preference when missing or invalid', () => {
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(undefined, false), 'light');
  assert.equal(resolveInitialTheme('auto', true), 'dark');
  assert.equal(resolveInitialTheme('', false), 'light');
});

test('getNextTheme toggles cleanly between light and dark', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});
