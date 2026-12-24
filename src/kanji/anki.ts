// Logique Anki pure (sans React Native) : rendu des modèles de cartes,
// conversion de la planification Anki, file de révision. Testée par anki.test.ts.

export type AudioItem = { kind: 'file'; name: string } | { kind: 'tts'; lang: string; text: string };

export type NoteType = {
  id: number;
  name: string;
  css: string;
  fields: string[]; // noms des champs, dans l'ordre
  templates: { ord: number; name: string; qfmt: string; afmt: string }[];
};

const stripHtml = (s: string) => s.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();

// Même expression que les filtres furigana/kana/kanji d'Anki : « 漢字[かんじ] »
const FURIGANA = / ?([^ >]+?)\[(.+?)\]/g;
const ruby = (s: string, fn: (base: string, reading: string) => string) =>
  s.replace(/&nbsp;/g, ' ').replace(FURIGANA, (m, base: string, reading: string) =>
    reading.startsWith('sound:') ? m : fn(base, reading));

function applyFilter(filter: string, value: string): string {
  const [name, ...opts] = filter.trim().split(/\s+/);
  switch (name) {
    case 'text': return stripHtml(value);
    case 'furigana': return ruby(value, (b, r) => `<ruby><rb>${b}</rb><rt>${r}</rt></ruby>`);
    case 'kana': return ruby(value, (_, r) => r);
    case 'kanji': return ruby(value, (b) => b);
    case 'tts': return `[anki:tts lang=${opts[0] ?? 'ja_JP'}]${stripHtml(value)}[/anki:tts]`;
    case 'type': return ''; // shortcut: pas de saisie de réponse, à ajouter si un paquet en dépend
    default: return value; // hint, cloze… affichés tels quels — shortcut: pas de cartes à trous
  }
}

const SECTION = /\{\{([#^])\s*([^}]+?)\s*\}\}([\s\S]*?)\{\{\/\s*\2\s*\}\}/;

export function renderTemplate(tmpl: string, fields: Record<string, string>, frontSide = ''): string {
  let out = tmpl;
  for (let m = SECTION.exec(out); m; m = SECTION.exec(out)) {
    const filled = stripHtml(fields[m[2]] ?? '') !== '';
    const keep = m[1] === '#' ? filled : !filled;
    out = out.slice(0, m.index) + (keep ? m[3] : '') + out.slice(m.index + m[0].length);
  }
  return out.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_, tag: string) => {
    if (tag === 'FrontSide') return frontSide;
    const parts = tag.split(':');
    let value = fields[parts.pop()!.trim()] ?? '';
    for (const f of parts.reverse()) value = applyFilter(f, value); // les filtres s'appliquent de droite à gauche
    return value;
  });
}

const AUDIO = /\[sound:(.+?)\]|\[anki:tts lang=([^\]]+)\]([\s\S]*?)\[\/anki:tts\]/g;
const REPLAY =
  '<a href="#" class="replay-button" style="text-decoration:none;font-size:1.4em" ' +
  'onclick="window.ReactNativeWebView.postMessage(\'replay\');return false">🔊</a>';

/** Remplace les sons et la synthèse vocale par un bouton 🔊 et renvoie la liste à lire, dans l'ordre. */
export function extractAudio(html: string): { html: string; audio: AudioItem[] } {
  const audio: AudioItem[] = [];
  const out = html.replace(AUDIO, (_, file: string | undefined, lang: string, text: string) => {
    audio.push(file ? { kind: 'file', name: file } : { kind: 'tts', lang: lang.replace('_', '-'), text });
    return REPLAY;
  });
  return { html: out, audio };
}

const plain = (s: string) => s.replace(/\s+/g, '');

/** The word to guess: the first field the question shows. */
const targetField = (qfmt: string) =>
  /\{\{(?!\s*[#^/!])(?:[^}:]*:)*\s*([^}]+?)\s*\}\}/.exec(qfmt.replace(/\{\{\s*FrontSide\s*\}\}/g, ''))?.[1];

/**
 * Fields shown with readings: a field (Expression) gets the furigana of the field that holds the same text
 * with readings in Anki's format (Reading: 話[はなし]), and {{kanji:X}} becomes {{furigana:X}}.
 * The word to guess (first field of the question) never gets readings, nor do its kanji in the sentence.
 * `known` (mature words of the deck) drops the readings of the kanji they contain.
 */
export function withFurigana(qfmt: string, fields: Record<string, string>, known?: string[]) {
  const target = targetField(qfmt);
  const word = target ? plain(stripHtml(applyFilter('kanji', fields[target] ?? ''))) : '';
  // shortcut: a kanji counts as known when a mature word contains it, even if read differently there
  const skip = (base: string) => (!!word && word.includes(base)) || !!known?.some((w) => w.includes(base));
  const rubyOf = (v: string) => ruby(v, (b, r) => (skip(b) ? b : `<ruby><rb>${b}</rb><rt>${r}</rt></ruby>`));
  const out = { ...fields };
  const readings = Object.values(fields).filter((v) => /\[(?!sound:)[^\]]+\]/.test(v));
  for (const [name, value] of Object.entries(fields)) {
    if (!value || name === target) continue;
    if (value.includes('[')) continue;
    const match = readings.find((r) => plain(applyFilter('kanji', r)) === plain(value));
    if (match) out[name] = rubyOf(match);
  }
  // {{kanji:X}}: the readings computed here replace the filter (except on the word to guess)
  const q = qfmt.replace(/\{\{(\s*)kanji:\s*([^}]+?)\s*\}\}/g, (m, sp: string, name: string) => {
    if (name === target) return m;
    out[`${name}--ruby`] = rubyOf(fields[name] ?? '');
    return `{{${sp}${name}--ruby}}`;
  });
  return { qfmt: q, fields: out };
}

/** The word a card asks for, without readings (used to list the mature words: see withFurigana). */
export function questionWord(nt: NoteType, noteFields: string[], ord: number) {
  const t = nt.templates.find((x) => x.ord === ord) ?? nt.templates[0];
  const fields = Object.fromEntries(nt.fields.map((name, i) => [name, noteFields[i] ?? '']));
  const target = targetField(t.qfmt);
  return target ? plain(stripHtml(applyFilter('kanji', fields[target] ?? ''))) : '';
}

export function renderCard(nt: NoteType, noteFields: string[], ord: number, furiganaFront = false, known?: string[]) {
  const t = nt.templates.find((x) => x.ord === ord) ?? nt.templates[0];
  const fields = Object.fromEntries(nt.fields.map((name, i) => [name, noteFields[i] ?? '']));
  const q = furiganaFront ? withFurigana(t.qfmt, fields, known) : { qfmt: t.qfmt, fields };
  const frontRaw = renderTemplate(q.qfmt, q.fields);
  const front = extractAudio(frontRaw);
  const back = extractAudio(renderTemplate(t.afmt, fields, frontRaw));
  // comme Anki : au verso on ne relit que les sons propres au verso, pas ceux de {{FrontSide}}
  const backOnly = extractAudio(renderTemplate(t.afmt, fields, ''));
  return { front: front.html, frontAudio: front.audio, back: back.html, backAudio: backOnly.audio };
}

// ---------- Lecture d'un fichier .apkg ----------

/** Décodeur protobuf minimal : numéro de champ → valeurs (nombre pour varint, octets sinon). */
export function readProto(b: Uint8Array) {
  const out = new Map<number, (number | Uint8Array)[]>();
  let i = 0;
  const varint = () => {
    let r = 0, mul = 1, x: number;
    do { x = b[i++]; r += (x & 0x7f) * mul; mul *= 128; } while (x & 0x80);
    return r;
  };
  while (i < b.length) {
    const key = varint();
    const wire = key & 7;
    let v: number | Uint8Array;
    if (wire === 0) v = varint();
    else if (wire === 2) { const len = varint(); v = b.subarray(i, i + len); i += len; }
    else if (wire === 1) { v = b.subarray(i, i + 8); i += 8; }
    else if (wire === 5) { v = b.subarray(i, i + 4); i += 4; }
    else throw new Error(`protobuf: unknown wire type ${wire}`);
    const f = Math.floor(key / 8);
    (out.get(f) ?? out.set(f, []).get(f)!).push(v);
  }
  return out;
}

const utf8 = new TextDecoder();
const protoString = (b: Uint8Array, field: number) => {
  const v = readProto(b).get(field)?.[0];
  return v instanceof Uint8Array ? utf8.decode(v) : '';
};

/** Index des médias du format récent : protobuf MediaEntries, l'entrée n° i est stockée sous le nom « i ». */
export function parseMediaIndex(b: Uint8Array): Record<string, string> {
  const out: Record<string, string> = {};
  (readProto(b).get(1) ?? []).forEach((e, i) => {
    const p = readProto(e as Uint8Array);
    const legacy = p.get(255)?.[0];
    out[String(typeof legacy === 'number' ? legacy : i)] = utf8.decode(p.get(1)?.[0] as Uint8Array);
  });
  return out;
}

export const isZstd = (b: Uint8Array) => b[0] === 0x28 && b[1] === 0xb5 && b[2] === 0x2f && b[3] === 0xfd;

/**
 * Rend une collection Anki ouvrable en mémoire :
 * - Anki l'enregistre en mode WAL (octets 18-19 = 2), impossible pour une base désérialisée (erreur 14) :
 *   on repasse en journal classique (1) ;
 * - Anki déclare ses colonnes de noms avec une collation « unicase » qu'il est seul à connaître :
 *   on la remplace par « nocase » (même longueur : le fichier reste valide).
 */
export function prepareCollection(db: Uint8Array) {
  const from = new TextEncoder().encode('COLLATE unicase');
  const to = new TextEncoder().encode('COLLATE nocase ');
  const out = db.slice();
  if (out[18] === 2) out[18] = 1;
  if (out[19] === 2) out[19] = 1;
  outer: for (let i = 0; i <= out.length - from.length; i++) {
    for (let j = 0; j < from.length; j++) if (out[i + j] !== from[j]) continue outer;
    out.set(to, i);
  }
  return out;
}

type Query = <T>(sql: string) => Promise<T[]>;

/** Lit une collection Anki, ancien format (schéma 11, JSON) ou récent (schéma 18, protobuf). */
export async function readCollection(all: Query) {
  const tables = new Set((await all<{ name: string }>("SELECT name FROM sqlite_master WHERE type = 'table'")).map((t) => t.name));
  const noteTypes: NoteType[] = [];
  const decks = new Map<number, { name: string; perDay: number }>();
  const [col] = await all<{ crt: number; models: string; decks: string; dconf: string }>(
    tables.has('notetypes') ? 'SELECT crt FROM col' : 'SELECT crt, models, decks, dconf FROM col');
  if (!col) throw new Error('Invalid Anki file: empty collection.');

  if (tables.has('notetypes')) {
    const fields = await all<{ ntid: number; ord: number; name: string }>('SELECT ntid, ord, name FROM fields ORDER BY ntid, ord');
    const tmpls = await all<{ ntid: number; ord: number; name: string; config: Uint8Array }>(
      'SELECT ntid, ord, name, config FROM templates ORDER BY ntid, ord');
    for (const nt of await all<{ id: number; name: string; config: Uint8Array }>('SELECT id, name, config FROM notetypes')) {
      noteTypes.push({
        id: nt.id,
        name: nt.name,
        css: protoString(nt.config, 3), // Notetype.Config.css
        fields: fields.filter((f) => f.ntid === nt.id).map((f) => f.name),
        templates: tmpls.filter((t) => t.ntid === nt.id).map((t) => ({
          ord: t.ord, name: t.name, qfmt: protoString(t.config, 1), afmt: protoString(t.config, 2),
        })),
      });
    }
    // shortcut: limite de nouvelles cartes du paquet non lue (protobuf DeckConfig) → 20/jour comme Anki par défaut
    for (const d of await all<{ id: number; name: string }>('SELECT id, name FROM decks')) {
      decks.set(d.id, { name: d.name.replace(/\x1f/g, '::'), perDay: 20 });
    }
  } else {
    const dconf = JSON.parse(col.dconf || '{}');
    for (const m of Object.values<any>(JSON.parse(col.models))) {
      noteTypes.push({
        id: Number(m.id), name: m.name, css: m.css ?? '',
        fields: [...m.flds].sort((a: any, b: any) => a.ord - b.ord).map((f: any) => f.name),
        templates: m.tmpls.map((t: any) => ({ ord: t.ord, name: t.name, qfmt: t.qfmt, afmt: t.afmt })),
      });
    }
    for (const d of Object.values<any>(JSON.parse(col.decks))) {
      decks.set(Number(d.id), { name: d.name, perDay: dconf[String(d.conf)]?.new?.perDay ?? 20 });
    }
  }

  const notes = await all<{ id: number; mid: number; flds: string }>('SELECT id, mid, flds FROM notes');
  const cards = await all<AnkiCardRow>('SELECT id, nid, did, ord, type, queue, due, ivl, reps, lapses, data FROM cards');
  const last = new Map((await all<{ cid: number; t: number }>('SELECT cid, MAX(id) AS t FROM revlog GROUP BY cid')).map((r) => [r.cid, r.t]));
  return { crt: col.crt, noteTypes, decks, notes, cards, last };
}

// ---------- Planification ----------

export type AnkiCardRow = {
  id: number; nid: number; did: number; ord: number;
  type: number; queue: number; due: number; ivl: number;
  reps: number; lapses: number; data: string | null;
};

const DAY_MS = 86_400_000;

/**
 * Convertit une carte Anki (SM-2 ou FSRS) en carte FSRS, en gardant la date d'échéance calculée par Anki.
 * `base` est une carte neuve du planificateur (elle fournit tous les champs attendus).
 */
export function ankiToFsrs<C extends object>(row: AnkiCardRow, crtSec: number, lastReviewMs: number | undefined, base: C, now: number) {
  if (row.type === 0) return { ...base, dueAt: new Date(now) };
  let mem: { s?: number; d?: number; lrt?: number } = {};
  try { mem = row.data ? JSON.parse(row.data) : {}; } catch { /* données FSRS absentes ou illisibles */ }
  // due : secondes Unix pour l'apprentissage du jour, sinon numéro de jour depuis la création de la collection
  const dueMs = row.due > 1e9 ? row.due * 1000 : (crtSec + row.due * 86_400) * 1000;
  const state = row.type === 2 ? 2 : row.type === 1 ? 1 : 3; // Review / Learning / Relearning
  const ivlDays = Math.max(row.ivl, 0); // ivl < 0 = secondes en apprentissage
  return {
    ...base,
    state,
    scheduleStatus: state === 2 ? 'review' : 'learning',
    stability: mem.s ?? Math.max(ivlDays, 1), // en SM-2 l'intervalle approche la stabilité FSRS (rétention 90 %)
    difficulty: mem.d ?? 5,
    dueAt: new Date(dueMs),
    // dernière révision : journal de révisions, sinon « lrt » (Anki récent), sinon déduite de l'échéance
    lastReviewAt: new Date(lastReviewMs ?? (mem.lrt ? mem.lrt * 1000 : dueMs - Math.max(ivlDays, 1) * DAY_MS)),
    reps: row.reps,
    lapses: row.lapses,
    scheduledDays: ivlDays,
    learningStep: 0,
  };
}

export type QueueCard = { id: number; newPos: number; suspended: boolean; state: number; due: number };
export const LEARN_AHEAD_MS = 20 * 60 * 1000; // comme la « limite d'apprentissage anticipé » d'Anki

/** Fin de la journée Anki : le lendemain à 4 h. */
export function dayCutoff(now: number) {
  const d = new Date(now);
  d.setHours(4, 0, 0, 0);
  if (d.getTime() <= now) d.setDate(d.getDate() + 1);
  return d.getTime();
}

export const ankiDayKey = (now: number) => {
  const d = new Date(dayCutoff(now) - DAY_MS);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

const earliest = (cards: QueueCard[]) =>
  cards.reduce<QueueCard | null>((a, c) => (!a || c.due < a.due ? c : a), null);

/** Ordre d'Anki : apprentissage échu, révisions du jour, nouvelles cartes, puis apprentissage anticipé. */
export function pickNext(cards: QueueCard[], now: number, newLeft: number, reviewLeft = Infinity): QueueCard | null {
  const active = cards.filter((c) => !c.suspended);
  const learning = active.filter((c) => c.state === 1 || c.state === 3);
  const cutoff = dayCutoff(now);
  const firstNew = newLeft > 0
    ? active.filter((c) => c.state === 0).sort((a, b) => a.newPos - b.newPos)[0] ?? null
    : null;
  return earliest(learning.filter((c) => c.due <= now))
    ?? (reviewLeft > 0 ? earliest(active.filter((c) => c.state === 2 && c.due < cutoff)) : null)
    ?? firstNew
    ?? earliest(learning.filter((c) => c.due <= now + LEARN_AHEAD_MS));
}

/** Compteurs bleu / rouge / vert d'Anki : nouvelles, en apprentissage, à réviser. */
export function deckCounts(cards: QueueCard[], now: number, newLeft: number, reviewLeft = Infinity) {
  const active = cards.filter((c) => !c.suspended);
  const cutoff = dayCutoff(now);
  return {
    newCount: Math.min(active.filter((c) => c.state === 0).length, Math.max(newLeft, 0)),
    learn: active.filter((c) => (c.state === 1 || c.state === 3) && c.due < cutoff).length,
    review: Math.min(active.filter((c) => c.state === 2 && c.due < cutoff).length, Math.max(reviewLeft, 0)),
  };
}

/** Intervalle affiché sous les boutons, au format d'Anki en français. */
export function formatInterval(ms: number) {
  const min = ms / 60_000;
  if (min < 1) return '<1m';
  if (min < 60) return `${Math.round(min)}m`;
  const h = min / 60;
  if (h < 24) return `${Math.round(h)}h`;
  const d = h / 24;
  const one = (x: number) => x.toFixed(1).replace(/\.0$/, '');
  if (d < 30) return `${Math.round(d)}d`;
  if (d < 365) return `${one(d / 30)}mo`;
  return `${one(d / 365)}y`;
}
