// npm test — vérifie la logique de progression et le contenu des cours.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {
  initialState, finishLesson, currentStreak, doneToday, nextLessonId,
} from './progress-logic.ts';
import { builtInCourses as courses } from './courses.ts';
import { JS_HARNESS, jsBody } from './runner.ts';
import type { CodeStep } from './types.ts';

const DAY = 24 * 60 * 60 * 1000;
const noon = new Date(2026, 11, 22, 12).getTime();

test('la série et l’objectif du jour', () => {
  let s = finishLesson(initialState(), 'js', 'a', 10, noon);
  s = finishLesson(s, 'js', 'b', 10, noon + 1000); // même jour
  assert.equal(s.streak, 1);
  assert.equal(doneToday(s, noon), 2);
  assert.equal(doneToday(s, noon + DAY), 0);
  s = finishLesson(s, 'rust', 'c', 10, noon + DAY);
  assert.equal(s.streak, 2);
  assert.equal(s.doneToday, 1);
  assert.equal(s.lastCourseId, 'rust');
  assert.equal(currentStreak(s, noon + 2 * DAY), 2);
  assert.equal(currentStreak(s, noon + 3 * DAY), 0);
  assert.equal(finishLesson(s, 'js', 'd', 10, noon + 3 * DAY).streak, 1);
  assert.equal(s.xp, 30);
  assert.equal(s.bestStreak, 2);
  assert.deepEqual(Object.values(s.days), [2, 1]);
});

test('la leçon suivante est la première non faite', () => {
  const ids = ['l1', 'l2', 'l3'];
  const s = finishLesson(initialState(), 'c', 'l1', 10, noon);
  assert.equal(nextLessonId(s, ids), 'l2');
  assert.equal(nextLessonId({ ...s, completed: ids }, ids), null);
});

const codeSteps = courses.flatMap((c) => c.units.flatMap((u) => u.lessons.flatMap((l) =>
  l.steps.filter((s): s is CodeStep => s.type === 'code').map((s) => ({ where: l.id, step: s })))));

test('le contenu des cours est valide', () => {
  const seen = new Set<string>();
  assert.equal(courses.length, 10);
  for (const course of courses) {
    const file = course.id;
    assert.ok(course.basedOn, `${file}: cours source manquant`);
    assert.ok(course.tagline && course.resources.length > 0, `${file}: tagline/ressources manquantes`);
    for (const r of course.resources) assert.match(r.url, /^https:\/\//, `${file}: lien non https`);
    for (const unit of course.units) for (const lesson of unit.lessons) {
      assert.ok(!seen.has(lesson.id), `id dupliqué ${lesson.id}`);
      seen.add(lesson.id);
      assert.ok(lesson.source?.url.startsWith('https://'), `${lesson.id}: chapitre source manquant`);
      assert.equal(lesson.steps[0].type, 'learn', `${lesson.id}: une leçon commence par une fiche`);
      assert.ok(lesson.steps.some((s: any) => s.type !== 'learn'), `${lesson.id}: aucun exercice`);
      lesson.steps.forEach((ex: any, n: number) => {
        const where = `${file} ${lesson.id} étape ${n + 1}`;
        if (ex.type === 'learn') {
          assert.ok(ex.title && ex.text, `${where}: fiche vide`);
          // un ` seul casse la mise en forme du code en ligne
          assert.equal((ex.text.match(/`/g) ?? []).length % 2, 0, `${where}: backtick non refermé`);
        } else if (ex.type === 'choice') {
          assert.ok(ex.prompt && ex.explanation, `${where}: prompt/explanation manquant`);
          assert.ok(ex.options.length >= 2, `${where}: moins de 2 options`);
          assert.ok(Number.isInteger(ex.answer) && ex.answer >= 0 && ex.answer < ex.options.length, `${where}: answer hors limites`);
          assert.equal(new Set(ex.options).size, ex.options.length, `${where}: options en double`);
        } else if (ex.type === 'code') {
          for (const k of ['prompt', 'starter', 'tests', 'hint', 'solution', 'explanation']) assert.ok(ex[k], `${where}: ${k} manquant`);
          assert.ok(ex.concept?.title && ex.concept.text, `${where}: concept card missing`);
          assert.equal(lesson.steps[n - 1].type, 'learn', `${where}: the concept card must come right before`);
          assert.equal((ex.prompt.match(/`/g) ?? []).length % 2, 0, `${where}: backtick non refermé`);
          if (ex.lang === 'rust') assert.ok(!ex.solution.includes('fn main'), `${where}: main est fourni par les tests`);
        } else if (ex.type === 'input') {
          assert.ok(ex.prompt && ex.explanation && ex.answers.length > 0, `${where}: prompt/explanation/answers missing`);
        } else {
          assert.equal(ex.type, 'order', `${where}: type inconnu`);
          assert.ok(ex.prompt && ex.explanation, `${where}: prompt/explanation manquant`);
          assert.ok(ex.options.length >= 3, `${where}: au moins 3 lignes`);
        }
      });
    }
  }
});

// Python et Rust : vérifiés par scripts/check-solutions.mjs (Python local, play.rust-lang.org).
test('exercices JS / JSX / Three.js : la solution passe les tests, le code de départ non', async () => {
  const { runProgram } = new Function(JS_HARNESS + '; return { runProgram };')();
  const js = codeSteps.filter(({ step }) => ['js', 'jsx', 'three'].includes(step.lang));
  assert.ok(js.length >= 30);
  for (const { where, step } of js) {
    const ok = await runProgram(jsBody(step, step.solution), THREE);
    assert.ok(ok.ok, `${where}: la solution échoue ${JSON.stringify(ok.lines.filter((l: any) => l.kind !== 'pass'))}`);
    const ko = await runProgram(jsBody(step, step.starter), THREE);
    assert.ok(!ko.ok, `${where}: le code de départ passe déjà les tests`);
  }
});
