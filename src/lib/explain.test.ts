import { test } from 'node:test';
import assert from 'node:assert/strict';
import { explainFailure } from './explain.ts';

test('errors become plain explanations', () => {
  const err = (text: string) => [{ kind: 'error' as const, text }];
  assert.match(explainFailure('js', err('ReferenceError: totl is not defined')) ?? '', /`totl` does not exist/);
  assert.match(explainFailure('js', err("TypeError: Cannot read properties of undefined (reading 'length')")) ?? '', /forgot to return/);
  assert.match(explainFailure('js', err('SyntaxError: Unexpected end of input')) ?? '', /closed/);
  assert.match(explainFailure('python', err("NameError: name 'df2' is not defined")) ?? '', /`df2`/);
  assert.match(explainFailure('python', err("KeyError: 'Price'")) ?? '', /case matters/);
  assert.match(explainFailure('rust', err('error[E0382]: borrow of moved value: `s`\n --> src/main.rs:7:5')) ?? '', /moved/);
  assert.match(explainFailure('rust', err('error[E0384]: cannot assign twice to immutable variable `count`')) ?? '', /let mut/);
});

test('failed checks point to expected vs got', () => {
  const lines = [
    { kind: 'pass' as const, text: 'name is "Ada"' },
    { kind: 'fail' as const, text: 'message is "Ada is 36" — expected "Ada is 36", got "${name} is ${age}"' },
  ];
  assert.match(explainFailure('js', lines) ?? '', /One check fails: “message is "Ada is 36"”\. Compare what was expected/);
  assert.equal(explainFailure('js', [{ kind: 'pass', text: 'ok' }]), null);
});
