// Japanese grammar course (JLPT N5 → N2), generated from the grammar points of the user's sheets,
// with JLPT-style practice tests (see ../grammar.ts).
import type { Course, GrammarPoint } from '../../lib/types';
import { grammarLessons } from '../grammar.ts';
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
const SOURCE: Record<Level, string> = {
  N5: 'https://jlptsensei.com/jlpt-n5-grammar-list/',
  N4: 'https://jlptsensei.com/jlpt-n4-grammar-list/',
  N3: 'https://jlptsensei.com/jlpt-n3-grammar-list/',
  N2: 'https://jlptsensei.com/jlpt-n2-grammar-list/',
};

export default {
  id: 'japanese-grammar',
  title: 'Japanese grammar (JLPT N5–N2)',
  tagline: 'Every grammar point of the N5 to N2 sheets: meaning, form, examples and fill-in-the-blank practice.',
  icon: 'language',
  color: '#BC002D',
  order: 10,
  category: 'language',
  language: 'Japanese',
  units: LEVELS.map(({ level, points }) => ({
    id: `jp-${level.toLowerCase()}`, title: `JLPT ${level}`,
    lessons: grammarLessons(`jp-${level.toLowerCase()}`, level.charCodeAt(1), points, { title: `JLPT Sensei – ${level} grammar list`, url: SOURCE[level] }),
  })),
  tests: { title: 'JLPT grammar tests', levels: LEVELS },
  resources: [
    { title: 'JLPT Sensei – grammar lists by level', url: 'https://jlptsensei.com/jlpt-n5-grammar-list/' },
    { title: 'Tofugu – Japanese grammar guides', url: 'https://www.tofugu.com/japanese-grammar/' },
    { title: 'IMABI – in-depth Japanese grammar', url: 'https://www.imabi.org/' },
    { title: 'Guide du japonais – the original sheets (French)', url: 'https://guidedujaponais.fr/' },
  ],
} satisfies Omit<Course, 'basedOn'>;
