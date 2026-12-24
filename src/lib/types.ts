/** Une étape de leçon : une fiche à lire (format Codecademy) ou un exercice. */
export type Step =
  | {
      type: 'learn';
      title: string;
      /** Paragraphes séparés par une ligne vide ; `code` en ligne et **gras** ; lignes « - » = liste. */
      text: string;
      code?: string;
      /** Illustration drawn under the card (see components/Figure.tsx). */
      figure?: string;
    }
  | {
      type: 'choice';
      prompt: string;
      code?: string;
      options: string[];
      /** Index de la bonne réponse dans `options` (ordre mélangé à l'affichage). */
      answer: number;
      explanation: string;
    }
  | {
      type: 'order';
      prompt: string;
      code?: string;
      /** Lignes dans le BON ordre (mélangées à l'affichage). L'ordre attendu doit être le seul valide. */
      options: string[];
      explanation: string;
    }
  | {
      /** Free answer typed by the learner (a number, a word, a chess move…). */
      type: 'input';
      prompt: string;
      code?: string;
      /** Accepted answers; compared ignoring case, extra spaces and a final period. */
      answers: string[];
      explanation: string;
    }
  | CodeStep;

/** Exercice où l'on écrit du code (format Codecademy), exécuté puis vérifié par des tests (voir lib/runner.ts). */
export type CodeStep = {
  type: 'code';
  /** js = JavaScript ; jsx = JavaScript + JSX (mini React) ; three = JavaScript + Three.js ; hlsl = pixel shader, tests in JS read pixels with rgb(u, v) and compare with expectNear; cpp = C++20 compiled on godbolt.org, tests contain int main() calling check(condition, "message"). */
  lang: 'js' | 'jsx' | 'three' | 'python' | 'rust' | 'hlsl' | 'cpp';
  /** Consigne (même mise en forme que le texte des fiches). */
  prompt: string;
  /** Code de départ affiché dans l'éditeur. */
  starter: string;
  /** Code ajouté après celui de l'élève : appelle check(condition, "message") ; en Rust, contient fn main(). */
  tests: string;
  /** Hint offered after a first failed run (like Codecademy); the solution comes after the second. */
  hint: string;
  /** Short card shown right before the exercise, explaining exactly the syntax it needs. */
  concept?: { title: string; text: string; code?: string };
  solution: string;
  explanation: string;
};

export type Link = { title: string; url: string };

export type Exercise = Exclude<Step, { type: 'learn' }>;
export type Lesson = {
  id: string;
  title: string;
  steps: Step[];
  /** Chapitre du cours célèbre dont la leçon reprend le programme. */
  source?: Link;
};
export type CourseUnit = { id: string; title: string; lessons: Lesson[] };
export type Course = {
  id: string;
  title: string;
  tagline: string;
  /** Ionicons icon name. */
  icon: string;
  color: string;
  order: number;
  units: CourseUnit[];
  /** Cours célèbre dont le programme est repris. */
  basedOn?: Link;
  /** Références gratuites pour aller plus loin. */
  resources: Link[];
  /** Tab the course lives in (default: code). */
  category?: Category;
  /** Language taught, for category "language" (e.g. "Japanese", "French"). */
  language?: string;
  /** Random practice tests (Languages → Exercises), drawn from these grammar points on every run. */
  tests?: { title: string; levels: { level: string; points: GrammarPoint[] }[] };
  /** Recap sheets shown in the course’s Library tab. */
  sheets?: Sheet[];
  /** Content hash of a downloaded module (to offer updates). */
  version?: string;
};

export const lessonsOf = (course: Course) => course.units.flatMap((u) => u.lessons);

/** One grammar point of a language course. In examples, the part the point teaches is wrapped in { }: it becomes the blank in exercises. */
export type GrammarPoint = {
  pattern: string;
  /** Reading in Latin letters (Japanese). */
  romaji?: string;
  meaning: string;
  /** How it is built (V = verb, N = noun…). */
  form: string;
  /** [sentence with one {blank}, English]. */
  ex: [string, string][];
  note?: string;
  /** Wrong answers that look plausible (particles, articles…); otherwise distractors come from other points of the level. */
  wrong?: string[];
};

export type Sheet = {
  id: string;
  title: string;
  /** Group in the Library tab (e.g. "Creational"). */
  family: string;
  /** One sentence: the problem it solves. */
  intent: string;
  /** When to reach for it (lines starting with "- "). */
  when: string;
  code: string;
  /** Traps and alternatives. */
  watch: string;
  url: string;
};
export type Category = 'code' | 'language' | 'other';
