// Sources of the downloadable course modules: scripts/export-modules.mjs writes them to modules/*.json.
// The app must not import this file (it would bundle every course again): it downloads the modules.
import { createHash } from 'node:crypto';
import { lessonsOf, type Course, type Link, type Step } from './types.ts';
import type { CatalogEntry } from './modules';
import { SHEETS } from '../courses/cheatsheets.ts';
import type { Practice } from '../courses/practice/index.ts';
import javascript from '../courses/javascript.ts';
import react from '../courses/react.ts';
import threejs from '../courses/threejs.ts';
import rust from '../courses/rust.ts';
import cybersecurity from '../courses/cybersecurity.ts';
import pythonData from '../courses/python-data.ts';
import aiCode from '../courses/ai-code.ts';
import python from '../courses/python.ts';
import hlsl from '../courses/hlsl.ts';
import cleanCode from '../courses/clean-code.ts';
import uxDesign from '../courses/ux-design.ts';
import cppUnreal from '../courses/cpp-unreal.ts';
import japanese from '../courses/japanese/index.ts';
import french from '../courses/french/index.ts';
import jsPractice from '../courses/practice/javascript.ts';
import reactPractice from '../courses/practice/react.ts';
import threePractice from '../courses/practice/threejs.ts';
import rustPractice from '../courses/practice/rust.ts';
import cyberPractice from '../courses/practice/cybersecurity.ts';
import pyPractice from '../courses/practice/python-data.ts';
import aiPractice from '../courses/practice/ai-code.ts';
import pyBasicsPractice from '../courses/practice/python.ts';
import hlslPractice from '../courses/practice/hlsl.ts';
import cleanPractice from '../courses/practice/clean-code.ts';
import uxPractice from '../courses/practice/ux-design.ts';
import cppPractice from '../courses/practice/cpp-unreal.ts';

// Le cours célèbre dont chaque cours reprend le programme.
const BASED_ON: Record<string, Link> = {
  'cpp-unreal': { title: 'learncpp.com + Epic’s Programming with C++ in Unreal Engine', url: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-with-cplusplus-in-unreal-engine' },
  'ux-design': { title: 'Laws of UX + Apple Human Interface Guidelines', url: 'https://lawsofux.com/' },
  'clean-code': { title: 'Refactoring.Guru – Refactoring and design patterns', url: 'https://refactoring.guru/' },
  hlsl: { title: 'The Book of Shaders (in HLSL)', url: 'https://thebookofshaders.com/' },
  python: { title: 'Codecademy – Learn Python 3', url: 'https://www.codecademy.com/learn/learn-python-3' },
  javascript: { title: 'javascript.info – The Modern JavaScript Tutorial', url: 'https://fr.javascript.info/' },
  react: { title: 'react.dev – Apprendre React', url: 'https://fr.react.dev/learn' },
  threejs: { title: 'Discover three.js', url: 'https://discoverthreejs.com/book/' },
  rust: { title: 'Le livre Rust (The Rust Programming Language)', url: 'https://jimskapt.github.io/rust-book-fr/' },
  cybersecurity: { title: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' },
  'python-data': { title: 'Kaggle Learn – Pandas', url: 'https://www.kaggle.com/learn/pandas' },
  'ai-code': { title: 'Anthropic – Prompt Engineering Interactive Tutorial', url: 'https://github.com/anthropics/prompt-eng-interactive-tutorial' },
};

// Ajoute à chaque leçon son chapitre source et ses exercices de code (fichiers de src/courses/practice/).
function withPractice(course: Course, practice: Practice): Course {
  return {
    ...course,
    basedOn: BASED_ON[course.id],
    units: course.units.map((u) => ({
      ...u,
      lessons: u.lessons.map((l) => ({
        ...l,
        source: practice[l.id]?.source,
        // each coding exercise is preceded by the card that explains its concept
        steps: [...l.steps, ...(practice[l.id]?.practice ?? []).flatMap((c): Step[] => (c.concept ? [{ type: 'learn', ...c.concept }, c] : [c]))],
      })),
    })),
  };
}

// A course = a file in src/courses/ (+ its exercises in practice/), added here, then `npm run modules`.
// Courses imported in the app live in course-store.ts.
export const builtInCourses: Course[] = [
  withPractice(javascript, jsPractice),
  withPractice(react, reactPractice),
  withPractice(threejs, threePractice),
  withPractice(rust, rustPractice),
  withPractice(cybersecurity, cyberPractice),
  withPractice(pythonData, pyPractice),
  withPractice(aiCode, aiPractice),
  withPractice(python, pyBasicsPractice),
  withPractice(hlsl, hlslPractice),
  { ...withPractice(cleanCode, cleanPractice), sheets: SHEETS },
  withPractice(uxDesign, uxPractice),
  withPractice(cppUnreal, cppPractice),
  // generated lessons already carry their source; no coding exercises
  { ...japanese, basedOn: { title: 'Guide du japonais – JLPT N5 to N2 grammar sheets', url: 'https://guidedujaponais.fr/' } },
  french,
].sort((a, b) => a.order - b.order);


/** A course as a downloadable module (version = content hash) and its line in modules/index.json. */
export function toModule(course: Course) {
  const json = JSON.stringify(course);
  const version = createHash('sha1').update(json).digest('hex').slice(0, 12);
  const entry: CatalogEntry = {
    id: course.id, title: course.title, tagline: course.tagline, icon: course.icon, color: course.color, order: course.order,
    category: course.category ?? 'code', ...(course.language ? { language: course.language } : {}),
    lessons: lessonsOf(course).length, size: json.length, version,
  };
  return { module: { ...course, version }, entry };
}
