import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applySuggestion, commonMistake, suggest } from './completion.ts';

test('a keyword expands into a snippet for each language', () => {
  const js = suggest('js', 'fo', 2);
  assert.equal(js.from, 0);
  assert.equal(js.items[0].label, 'for (let i…)');
  assert.ok(suggest('python', 'fo', 2).items.some((s) => s.insert.startsWith('for item in')));
  assert.ok(suggest('rust', 'fo', 2).items.some((s) => s.insert.startsWith('for item in')));
});

test('methods after a dot, by object', () => {
  assert.ok(suggest('js', 'list.fi', 7).items.some((s) => s.label === 'filter'));
  assert.ok(suggest('js', 'Math.', 5).items.some((s) => s.label === 'floor'));
  assert.ok(suggest('three', 'new THREE.Sc', 12).items.some((s) => s.insert === 'Scene()'));
  assert.ok(suggest('python', 'df.gr', 5).items.some((s) => s.label === 'groupby'));
  assert.ok(suggest('rust', 'String::f', 9).items.some((s) => s.label === 'from'));
});

test('names already in the code are suggested', () => {
  const code = 'const totalPrice = 3;\ntot';
  assert.ok(suggest('js', code, code.length).items.some((s) => s.label === 'totalPrice'));
  assert.deepEqual(suggest('js', 'x = 1 ', 6).items, []); // nothing typed: nothing suggested
});

test('applying a snippet keeps the indentation and places the cursor', () => {
  const code = 'function f() {\n  fo\n}';
  const cursor = code.indexOf('fo') + 2;
  const { from, items } = suggest('js', code, cursor);
  const r = applySuggestion(code, from, cursor, items[0]);
  assert.equal(r.code, 'function f() {\n  for (let i = 0; i < ; i++) {\n    \n  }\n}');
  assert.equal(r.code[r.cursor], ';'); // cursor right before ";", where the limit goes
});

test('classic mistakes are explained', () => {
  assert.match(commonMistake('js', 'const m = "${name} is ${age}";') ?? '', /backticks/);
  assert.equal(commonMistake('js', 'const m = `${name} is ${age}`;'), null);
  assert.match(commonMistake('python', 'for x in items\n    print(x)') ?? '', /colon/);
  assert.equal(commonMistake('python', 'for x in items:\n    print(x)'), null);
});
