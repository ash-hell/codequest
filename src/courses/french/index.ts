// French for beginners (CEFR A1–A2), explained in English, with practice tests (see ../grammar.ts).
import type { Course } from '../../lib/types';
import { grammarLessons } from '../grammar.ts';
import a1 from './a1.ts';
import a2 from './a2.ts';

const LEVELS = [{ level: 'A1', points: a1 }, { level: 'A2', points: a2 }];
const SOURCE = {
  A1: { title: 'Lawless French – beginner grammar', url: 'https://www.lawlessfrench.com/grammar/' },
  A2: { title: 'Lawless French – grammar lessons', url: 'https://www.lawlessfrench.com/grammar/' },
};

export default {
  id: 'french',
  title: 'French for beginners (A1–A2)',
  tagline: 'The grammar you need for everyday French: being and having, articles, questions, the past and the future.',
  icon: 'chatbubbles',
  color: '#0055A4',
  order: 11,
  category: 'language',
  language: 'French',
  basedOn: { title: 'CEFR levels A1–A2 (Council of Europe)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale' },
  units: LEVELS.map(({ level, points }, i) => ({
    id: `fr-${level.toLowerCase()}`, title: `Level ${level}`,
    lessons: grammarLessons(`fr-${level.toLowerCase()}`, 70 + i, points, SOURCE[level as 'A1' | 'A2']),
  })),
  tests: { title: 'Grammar tests', levels: LEVELS },
  resources: [
    { title: 'TV5Monde – Learn French (free exercises by level)', url: 'https://apprendre.tv5monde.com/en' },
    { title: 'Lawless French – grammar and vocabulary', url: 'https://www.lawlessfrench.com/' },
    { title: 'Kwiziq French – grammar reference', url: 'https://french.kwiziq.com/revision/grammar' },
    { title: 'Le Conjugueur – conjugation tables', url: 'https://leconjugueur.lefigaro.fr/' },
  ],
} satisfies Course;
