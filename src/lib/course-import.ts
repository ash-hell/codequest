// Importing courses written by an AI (ChatGPT, Gemini, Claude…) or by hand, as JSON.
// The text comes from outside the app: everything is checked, with error messages that say where the problem is.
import type { Course, CourseUnit, Lesson, Step } from './types';

export const LANGS = ['js', 'jsx', 'three', 'python', 'rust', 'hlsl', 'cpp'] as const;
const MAX_SIZE = 2_000_000;

export class CourseError extends Error {}

const slug = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'course';

/** Finds the JSON in an AI reply: inside a ``` block if there is one, otherwise from the first { to the last }. */
export function extractJson(text: string) {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/.exec(text);
  const body = fenced ? fenced[1] : text;
  const start = body.indexOf('{');
  const end = body.lastIndexOf('}');
  if (start === -1 || end < start) throw new CourseError('No JSON found. Paste the whole answer of the AI, or a .json file.');
  return body.slice(start, end + 1);
}

function str(v: unknown, where: string, optional = false): string {
  if (typeof v === 'string' && v.trim()) return v;
  if (optional && (v === undefined || v === null || v === '')) return '';
  throw new CourseError(`${where} must be a non-empty text.`);
}

function list(v: unknown, where: string, min = 1): unknown[] {
  if (!Array.isArray(v) || v.length < min) throw new CourseError(`${where} must be a list of at least ${min} item(s).`);
  return v;
}

function obj(v: unknown, where: string): Record<string, unknown> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) throw new CourseError(`${where} must be an object { … }.`);
  return v as Record<string, unknown>;
}

function step(raw: unknown, where: string): Step {
  const s = obj(raw, where);
  const code = typeof s.code === 'string' && s.code ? { code: s.code } : {};
  switch (s.type) {
    case 'learn':
      return { type: 'learn', title: str(s.title, `${where}.title`), text: str(s.text, `${where}.text`), ...code };
    case 'choice': {
      const options = list(s.options, `${where}.options`, 2).map((o, i) => str(String(o ?? ''), `${where}.options[${i}]`));
      // AIs sometimes give the answer as the option text instead of its index
      const answer = typeof s.answer === 'number' ? s.answer : options.indexOf(String(s.answer));
      if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) {
        throw new CourseError(`${where}.answer must be the index (0 = first) of the right option.`);
      }
      return { type: 'choice', prompt: str(s.prompt, `${where}.prompt`), options, answer, explanation: str(s.explanation, `${where}.explanation`, true), ...code };
    }
    case 'order':
      return {
        type: 'order', prompt: str(s.prompt, `${where}.prompt`),
        options: list(s.options, `${where}.options`, 2).map((o, i) => str(o, `${where}.options[${i}]`)),
        explanation: str(s.explanation, `${where}.explanation`, true), ...code,
      };
    case 'input': {
      const answers = (Array.isArray(s.answers) ? s.answers : [s.answer]).map((a, i) => str(String(a ?? ''), `${where}.answers[${i}]`));
      return { type: 'input', prompt: str(s.prompt, `${where}.prompt`), answers, explanation: str(s.explanation, `${where}.explanation`, true), ...code };
    }
    case 'code': {
      const lang = s.lang as (typeof LANGS)[number];
      if (!LANGS.includes(lang)) throw new CourseError(`${where}.lang must be one of: ${LANGS.join(', ')}.`);
      return {
        type: 'code', lang,
        prompt: str(s.prompt, `${where}.prompt`),
        starter: typeof s.starter === 'string' ? s.starter : '',
        tests: str(s.tests, `${where}.tests`),
        solution: str(s.solution, `${where}.solution`),
        hint: str(s.hint, `${where}.hint`, true) || 'Read the card before this exercise again.',
        explanation: str(s.explanation, `${where}.explanation`, true),
      };
    }
    default:
      throw new CourseError(`${where}.type must be learn, choice, order, input or code (found: ${JSON.stringify(s.type)}).`);
  }
}

/**
 * Checks and normalizes a course. Missing ids are generated; a course without units but with
 * "lessons" gets a single unit. `takenIds` = ids of the built-in courses, which cannot be replaced.
 */
export function normalizeCourse(raw: unknown, takenIds: string[] = []): Course {
  const c = obj(raw, 'The course');
  const title = str(c.title, 'title');
  let id = typeof c.id === 'string' && c.id ? slug(c.id) : slug(title);
  if (takenIds.includes(id)) id = `my-${id}`;
  const rawUnits = c.units ?? (c.lessons ? [{ title, lessons: c.lessons }] : undefined);
  const usedIds = new Set<string>();
  const units: CourseUnit[] = list(rawUnits, 'units').map((ru, u) => {
    const unit = obj(ru, `units[${u}]`);
    const lessons: Lesson[] = list(unit.lessons, `units[${u}].lessons`).map((rl, l) => {
      const lesson = obj(rl, `units[${u}].lessons[${l}]`);
      const where = `units[${u}].lessons[${l}]`;
      const steps = list(lesson.steps, `${where}.steps`).map((rs, n) => step(rs, `${where}.steps[${n}]`));
      // keep ids made by the app (progress is saved by lesson id, so reordering must not change them)
      const given = typeof lesson.id === 'string' && lesson.id.startsWith(`${id}-`) && !usedIds.has(lesson.id) ? lesson.id : null;
      let lessonId = given ?? `${id}-${u + 1}-${l + 1}`;
      while (usedIds.has(lessonId)) lessonId += 'b';
      usedIds.add(lessonId);
      return { id: lessonId, title: str(lesson.title, `${where}.title`), steps };
    });
    return { id: `${id}-u${u + 1}`, title: str(unit.title, `units[${u}].title`), lessons };
  });
  const color = typeof c.color === 'string' && /^#[0-9a-f]{6}$/i.test(c.color) ? c.color : '#6E6E73';
  const resources = (Array.isArray(c.resources) ? c.resources : [])
    .filter((r): r is { title: string; url: string } =>
      !!r && typeof r.title === 'string' && typeof r.url === 'string' && /^https:\/\//.test(r.url))
    .map((r) => ({ title: r.title, url: r.url }));
  const category = (['code', 'language', 'other'] as const).find((k) => k === c.category) ?? 'other';
  const language = category === 'language' && typeof c.language === 'string' && c.language.trim() ? c.language.trim().slice(0, 30) : undefined;
  return {
    // a language course without its language can't be listed under Languages
    id, title, units, color, resources, category: category === 'language' && !language ? 'other' : category,
    ...(language ? { language } : {}),
    tagline: typeof c.tagline === 'string' ? c.tagline : '',
    icon: typeof c.icon === 'string' && c.icon ? c.icon : 'book-outline',
    order: 100,
  };
}

/** Text pasted by the user (or a file's content) → a checked course. */
export function parseCourse(text: string, takenIds: string[] = []): Course {
  if (text.length > MAX_SIZE) throw new CourseError('This text is too large for a course (2 MB max).');
  let raw: unknown;
  try {
    raw = JSON.parse(extractJson(text));
  } catch (e) {
    if (e instanceof CourseError) throw e;
    throw new CourseError(`The JSON is invalid (${(e as Error).message}). Ask the AI to answer with valid JSON only.`);
  }
  return normalizeCourse(raw, takenIds);
}

/** Answer comparison for "input" steps: ignores case, accents, extra spaces and a final period. */
export const normalizeAnswer = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim().replace(/\.$/, '');

/** Prompt to paste into any AI (ChatGPT, Gemini, Claude…) to get a course the app can import. */
export function aiPrompt(topic: string) {
  return `Create a short course for a learning app about: ${topic || '<TOPIC>'}.

Answer with ONE JSON object only (no text before or after), in English, following this format exactly:

{
  "title": "Course title",
  "tagline": "One sentence describing the course",
  "icon": "book-outline",
  "color": "#3366CC",
  "category": "code" | "language" | "other",
  "language": "only for category language: the language taught, in English (e.g. \"Spanish\")",
  "units": [
    {
      "title": "Unit title",
      "lessons": [
        {
          "title": "Lesson title",
          "steps": [
            { "type": "learn", "title": "Card title", "text": "Short explanation. Paragraphs separated by a blank line (\\n\\n). **bold**, \`inline code\`, lines starting with \\"- \\" become bullet points.", "code": "optional example, shown in monospace" },
            { "type": "choice", "prompt": "Question?", "options": ["right answer", "wrong 1", "wrong 2"], "answer": 0, "explanation": "Why." },
            { "type": "input", "prompt": "Question with a short typed answer?", "answers": ["accepted answer", "other accepted spelling"], "explanation": "Why." },
            { "type": "order", "prompt": "Put these in order:", "options": ["first", "second", "third"], "explanation": "Why." }
          ]
        }
      ]
    }
  ],
  "resources": [{ "title": "A free reference", "url": "https://…" }]
}

Rules:
- 2 or 3 units, 2 to 4 lessons per unit, each lesson takes about 5 minutes.
- Every lesson starts with a "learn" card, and EVERY exercise is preceded by a "learn" card that explains exactly what the exercise needs.
- Mix exercise types. "answer" is the index of the right option (0 = first); options are shuffled by the app. In "order", list the items in the RIGHT order (the app shuffles them), and make that order the only valid one.
- "input" answers must be short and unambiguous (a number, a word, a move like "e4").
- "code" exercises (optional) are for programming topics only:
  { "type": "code", "lang": "js" | "python" | "rust", "prompt": "Task", "starter": "code shown in the editor", "tests": "checks", "solution": "working code", "hint": "a hint", "explanation": "Why." }
  The tests run after the learner's code. In js and python, prefer expect(actual, expected, "message") (it shows what was expected and what the code gave), or check(condition, "message"); in rust they are a fn main() { … } calling check(condition, "message"). The solution must pass every check and the starter must fail at least one.
- "icon" is an Ionicons name (e.g. "book-outline", "school-outline", "cloud-outline", "calculator-outline", "bulb-outline", "language-outline", "musical-notes-outline", "globe-outline"). "color" is a hex color.
- "category": "code" for programming, "language" to learn a human language (then give "language"), "other" for anything else.
- Only cite resources that really exist, with https URLs.`;
}
