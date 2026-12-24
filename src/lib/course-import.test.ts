import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aiPrompt, CourseError, normalizeAnswer, normalizeCourse, parseCourse } from './course-import.ts';

const lesson = (title: string) => ({
  title,
  steps: [
    { type: 'learn', title: 'Openings', text: 'Control the center.' },
    { type: 'choice', prompt: 'Best first move?', options: ['e4', 'h4'], answer: 'e4', explanation: 'Center.' },
    { type: 'input', prompt: '2 + 2?', answers: ['4', 'four'], explanation: 'Basic.' },
  ],
});

test('an AI answer with text around the JSON is imported', () => {
  const answer = 'Sure! Here is your course:\n```json\n' + JSON.stringify({ title: 'Chess basics', units: [{ title: 'Start', lessons: [lesson('First moves')] }] }) + '\n```\nEnjoy!';
  const c = parseCourse(answer);
  assert.equal(c.id, 'chess-basics');
  assert.equal(c.units[0].lessons[0].id, 'chess-basics-1-1');
  const choice = c.units[0].lessons[0].steps[1];
  assert.ok(choice.type === 'choice' && choice.answer === 0, 'answer given as text becomes an index');
  assert.equal(c.icon, 'book-outline');
});

test('lenient shapes and stable ids', () => {
  const c = parseCourse(JSON.stringify({ title: 'Stoicism', lessons: [lesson('A'), lesson('B')] }));
  assert.equal(c.units.length, 1, 'lessons without units get one unit');
  // reordered lessons keep their ids (progress is saved by id)
  const swapped = { ...c, units: [{ ...c.units[0], lessons: [c.units[0].lessons[1], c.units[0].lessons[0]] }] };
  assert.deepEqual(parseCourse(JSON.stringify(swapped)).units[0].lessons.map((l) => l.id), ['stoicism-1-2', 'stoicism-1-1']);
  // a foreign id (e.g. a built-in lesson id) is not trusted
  const foreign = { title: 'X', lessons: [{ ...lesson('A'), id: 'js-1-1' }] };
  assert.equal(parseCourse(JSON.stringify(foreign)).units[0].lessons[0].id, 'x-1-1');
  assert.equal(parseCourse(JSON.stringify({ title: 'JavaScript', lessons: [lesson('A')] }), ['javascript']).id, 'my-javascript');
});

test('errors say where the problem is', () => {
  const bad = (course: unknown, msg: RegExp) =>
    assert.throws(() => parseCourse(JSON.stringify(course)), (e: Error) => e instanceof CourseError && msg.test(e.message));
  bad({ title: 'T', lessons: [{ title: 'L', steps: [{ type: 'quiz' }] }] }, /units\[0\]\.lessons\[0\]\.steps\[0\]\.type/);
  bad({ title: 'T', lessons: [{ title: 'L', steps: [{ type: 'choice', prompt: 'Q', options: ['a', 'b'], answer: 5 }] }] }, /answer/);
  bad({ title: 'T', lessons: [] }, /units/);
  bad({ lessons: [lesson('A')] }, /title/);
  assert.throws(() => parseCourse('no json here'), CourseError);
  assert.throws(() => parseCourse('{ "title": "x", }'), /invalid/);
});

test('typed answers are compared loosely', () => {
  assert.equal(normalizeAnswer('  Épicure. '), 'epicure');
  assert.equal(normalizeAnswer('Nf3'), normalizeAnswer('nf3'));
  assert.ok(aiPrompt('chess').includes('about: chess'));
});

test('category and language of an imported course', () => {
  const units = [{ title: 'U', lessons: [{ title: 'L', steps: [{ type: 'learn', title: 'T', text: 'x' }] }] }];
  assert.equal(normalizeCourse({ title: 'A', units }).category, 'other');
  const fr = normalizeCourse({ title: 'B', units, category: 'language', language: ' French ' });
  assert.deepEqual([fr.category, fr.language], ['language', 'French']);
  assert.equal(normalizeCourse({ title: 'C', units, category: 'language' }).category, 'other');
});
