import type { Practice } from './index';

// UI / UX has no coding exercises (the user prefers reading cards, figures and quizzes): only the source chapters.
const LAWS = 'https://lawsofux.com/';
const HIG = 'https://developer.apple.com/design/human-interface-guidelines/';

export default {
  'ux-1-1': { source: { title: 'Laws of UX – Fitts’s law', url: LAWS + 'fittss-law/' } },
  'ux-1-2': { source: { title: 'Laws of UX – Chunking', url: LAWS + 'chunking/' } },
  'ux-1-3': { source: { title: 'Laws of UX – Law of Proximity', url: LAWS + 'law-of-proximity/' } },
  'ux-1-4': { source: { title: 'Laws of UX – Doherty Threshold', url: LAWS + 'doherty-threshold/' } },
  'ux-2-1': { source: { title: 'Apple HIG – Layout', url: HIG + 'layout' } },
  'ux-2-2': { source: { title: 'Apple HIG – Accessibility', url: HIG + 'accessibility' } },
} satisfies Practice;
