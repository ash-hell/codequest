// Japanese grammar course (JLPT N5 → N2), generated from the grammar points of the user's sheets,
// and practice tests in the JLPT style whose questions, sentences and options change on every run.
import type { Course, Exercise, Lesson, Step } from '../../lib/types';
import type { GrammarPoint } from './types.ts';
import n5 from './n5.ts';
import n4 from './n4.ts';
import n3 from './n3.ts';
import n2a from './n2a.ts';
import n2b from './n2b.ts';

export type Level = 'N5' | 'N4' | 'N3' | 'N2';
export const LEVELS: { level: Level; points: GrammarPoint[] }[] = [
  { level: 'N5', points: n5 },
  { level: 'N4', points: n4 },
  { level: 'N3', points: n3 },
  { level: 'N2', points: [...n2a, ...n2b] },
];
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
export function splitBlank(jp: string) {
  const m = /\{([^}]+)\}/.exec(jp)!;
  return { question: jp.slice(0, m.index) + BLANK + jp.slice(m.index + m[0].length), answer: m[1], full: jp.replace(/[{}]/g, '') };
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
  const [jp, en] = point.ex[exIndex];
  const { question, answer, full } = splitBlank(jp);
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
    prompt: `What does 〜${point.pattern} (${point.romaji}) express?`,
    options,
    answer: options.indexOf(point.meaning),
    explanation: `${point.pattern}: ${point.meaning}. Form: ${point.form}.`,
  };
}

const card = (p: GrammarPoint): Step => ({
  type: 'learn',
  title: `${p.pattern} · ${p.meaning}`,
  text: [
    `**${p.romaji}** — ${p.meaning}.`,
    `**Form:** ${p.form}`,
    ...(p.note ? [p.note] : []),
    `**Examples**\n${p.ex.map(([jp, en]) => `- ${jp.replace(/\{([^}]+)\}/, '**$1**')} — ${en}`).join('\n')}`,
  ].join('\n\n'),
});

const SOURCE: Record<Level, string> = {
  N5: 'https://jlptsensei.com/jlpt-n5-grammar-list/',
  N4: 'https://jlptsensei.com/jlpt-n4-grammar-list/',
  N3: 'https://jlptsensei.com/jlpt-n3-grammar-list/',
  N2: 'https://jlptsensei.com/jlpt-n2-grammar-list/',
};

function lessonsOf(level: Level, points: GrammarPoint[]): Lesson[] {
  const out: Lesson[] = [];
  for (let i = 0; i < points.length; i += PER_LESSON) {
    const group = points.slice(i, i + PER_LESSON);
    const n = i / PER_LESSON + 1;
    const rand = seeded(level.charCodeAt(1) * 1000 + n);
    out.push({
      id: `jp-${level.toLowerCase()}-${n}`,
      title: group.map((p) => p.pattern.split(' / ')[0].split(' (')[0]).join(' · '),
      source: { title: `JLPT Sensei – ${level} grammar list`, url: SOURCE[level] },
      steps: [
        ...group.map(card),
        ...shuffle([...group.map((p) => blankQuestion(p, 0, points, rand)), meaningQuestion(group[Math.floor(rand() * group.length)], points, rand)], rand),
      ],
    });
  }
  return out;
}

export default {
  id: 'japanese-grammar',
  title: 'Japanese grammar (JLPT N5–N2)',
  tagline: 'Every grammar point of the N5 to N2 sheets: meaning, form, examples and fill-in-the-blank practice.',
  icon: 'language',
  color: '#BC002D',
  order: 10,
  units: LEVELS.map(({ level, points }) => ({ id: `jp-${level.toLowerCase()}`, title: `JLPT ${level}`, lessons: lessonsOf(level, points) })),
  resources: [
    { title: 'JLPT Sensei – grammar lists by level', url: 'https://jlptsensei.com/jlpt-n5-grammar-list/' },
    { title: 'Tofugu – Japanese grammar guides', url: 'https://www.tofugu.com/japanese-grammar/' },
    { title: 'IMABI – in-depth Japanese grammar', url: 'https://www.imabi.org/' },
    { title: 'Guide du japonais – the original sheets (French)', url: 'https://guidedujaponais.fr/' },
  ],
} satisfies Omit<Course, 'basedOn'>;

/**
 * A JLPT-style practice test: random grammar points of the level, a random example sentence for each,
 * random wrong options, in random order — two runs never look the same, so answers can’t be learnt by heart.
 */
export function makeTest(level: Level, count = 20, rand: () => number = Math.random): Exercise[] {
  const points = LEVELS.find((l) => l.level === level)!.points;
  return shuffle(points, rand).slice(0, count).map((p) =>
    rand() < 0.75 ? blankQuestion(p, Math.floor(rand() * p.ex.length), points, rand) : meaningQuestion(p, points, rand));
}
