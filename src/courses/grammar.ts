// Language courses built from grammar points (Japanese, French): lessons with a card per point and fill-in-the-blank
// questions, and practice tests whose questions, sentences and options change on every run.
// Also used by the app (lib/test screen), so it must not import course data.
import type { Exercise, GrammarPoint, Lesson, Link, Step } from '../lib/types';

const PER_LESSON = 5;
const BLANK = '（　　）';

/** Small seeded random generator: lessons stay the same from one day to the next, tests use Math.random. */
export function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle<T>(list: T[], rand: () => number) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** "飲み{たい}です" → the sentence with a blank, and the answer. */
export function splitBlank(text: string) {
  const m = /\{([^}]+)\}/.exec(text)!;
  return { question: text.slice(0, m.index) + BLANK + text.slice(m.index + m[0].length), answer: m[1], full: text.replace(/[{}]/g, '') };
}

/** Three wrong options: the point's own plausible mistakes first, then grammar from other points of the level. */
function distractors(point: GrammarPoint, answer: string, all: GrammarPoint[], rand: () => number) {
  const others = shuffle(all.filter((p) => p !== point), rand).map((p) => splitBlank(p.ex[Math.floor(rand() * p.ex.length)][0]).answer);
  const pool = [...shuffle(point.wrong ?? [], rand), ...others];
  const out: string[] = [];
  for (const w of pool) if (w !== answer && !out.includes(w) && out.length < 3) out.push(w);
  return out;
}

function blankQuestion(point: GrammarPoint, exIndex: number, all: GrammarPoint[], rand: () => number): Exercise {
  const [text, en] = point.ex[exIndex];
  const { question, answer, full } = splitBlank(text);
  const options = shuffle([answer, ...distractors(point, answer, all, rand)], rand);
  return {
    type: 'choice',
    prompt: `Fill in the blank:\n${question}\n“${en}”`,
    options,
    answer: options.indexOf(answer),
    explanation: `${full} — ${point.pattern}: ${point.meaning}.`,
  };
}

function meaningQuestion(point: GrammarPoint, all: GrammarPoint[], rand: () => number): Exercise {
  const wrong = shuffle(all.filter((p) => p !== point && p.meaning !== point.meaning), rand).slice(0, 3).map((p) => p.meaning);
  const options = shuffle([point.meaning, ...wrong], rand);
  return {
    type: 'choice',
    prompt: point.romaji ? `What does 〜${point.pattern} (${point.romaji}) express?` : `What does “${point.pattern}” express?`,
    options,
    answer: options.indexOf(point.meaning),
    explanation: `${point.pattern}: ${point.meaning}. Form: ${point.form}.`,
  };
}

const card = (p: GrammarPoint): Step => ({
  type: 'learn',
  title: `${p.pattern} · ${p.meaning}`,
  text: [
    p.romaji ? `**${p.romaji}** — ${p.meaning}.` : `**${p.meaning}**`,
    `**Form:** ${p.form}`,
    ...(p.note ? [p.note] : []),
    `**Examples**\n${p.ex.map(([text, en]) => `- ${text.replace(/\{([^}]+)\}/, '**$1**')} — ${en}`).join('\n')}`,
  ].join('\n\n'),
});

/** Lessons of one level: 5 points each, ids `${prefix}-${n}` (progress is saved by id: never reorder published points). */
export function grammarLessons(prefix: string, seed: number, points: GrammarPoint[], source?: Link): Lesson[] {
  const out: Lesson[] = [];
  for (let i = 0; i < points.length; i += PER_LESSON) {
    const group = points.slice(i, i + PER_LESSON);
    const n = i / PER_LESSON + 1;
    const rand = seeded(seed * 1000 + n);
    out.push({
      id: `${prefix}-${n}`,
      title: group.map((p) => p.pattern.split(' / ')[0].split(' (')[0]).join(' · '),
      ...(source ? { source } : {}),
      steps: [
        ...group.map(card),
        ...shuffle([...group.map((p) => blankQuestion(p, 0, points, rand)), meaningQuestion(group[Math.floor(rand() * group.length)], points, rand)], rand),
      ],
    });
  }
  return out;
}

/**
 * A practice test: random grammar points of the level, a random example sentence for each,
 * random wrong options, in random order — two runs never look the same, so answers can’t be learnt by heart.
 */
export function makeTest(points: GrammarPoint[], count = 20, rand: () => number = Math.random): Exercise[] {
  return shuffle(points, rand).slice(0, count).map((p) =>
    rand() < 0.75 ? blankQuestion(p, Math.floor(rand() * p.ex.length), points, rand) : meaningQuestion(p, points, rand));
}
