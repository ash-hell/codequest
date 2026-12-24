// Stockage des paquets (SQLite), planificateur FSRS et import .apkg.
import * as SQLite from 'expo-sqlite';
import { strFromU8, unzipSync } from 'fflate';
import { decompress } from 'fzstd';
import { DefaultScheduler, type Grade } from 'ts-fsrs';
import {
  ankiDayKey, ankiToFsrs, isZstd, parseMediaIndex, prepareCollection, questionWord, readCollection,
  type NoteType, type QueueCard,
} from './anki';
import { prepareMedia, saveMedia } from './media';
import { getSettings } from '../lib/theme';

// Même modèle et mêmes étapes par défaut qu'Anki avec FSRS activé ; rétention choisie dans les réglages.
const schedulers = new Map<number, ReturnType<typeof makeScheduler>>();
const makeScheduler = (desiredRetention: number) => DefaultScheduler({
  version: 'FSRS-6',
  desiredRetention,
  learningSteps: ['1m', '10m'],
  relearningSteps: ['10m'],
  enableFuzz: true,
});
export function scheduler() {
  const r = getSettings().kanji.retention;
  if (!schedulers.has(r)) schedulers.set(r, makeScheduler(r));
  return schedulers.get(r)!;
}
type Scheduler = Awaited<ReturnType<typeof makeScheduler>>;
export type FsrsCard = ReturnType<Scheduler['newCard']>;

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;
export function db() {
  dbPromise ??= SQLite.openDatabaseAsync('kanji.db').then(async (d) => {
    await d.execAsync(`
      CREATE TABLE IF NOT EXISTS decks (id INTEGER PRIMARY KEY, name TEXT, newPerDay INTEGER, newDay TEXT, newDone INTEGER DEFAULT 0);
      CREATE TABLE IF NOT EXISTS notetypes (id INTEGER PRIMARY KEY, json TEXT);
      CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, mid INTEGER, flds TEXT);
      CREATE TABLE IF NOT EXISTS cards (id INTEGER PRIMARY KEY, nid INTEGER, did INTEGER, ord INTEGER,
        suspended INTEGER, newPos INTEGER, due INTEGER, state INTEGER, fsrs TEXT);
      CREATE INDEX IF NOT EXISTS cards_did ON cards (did);
    `);
    // reviews done today, for the daily review limit (column added after the first release)
    // lang: the Languages tab a deck is listed in (NULL = Japanese, decks imported before)
    for (const col of ['revDay TEXT', 'revDone INTEGER DEFAULT 0', 'lang TEXT']) {
      await d.execAsync(`ALTER TABLE decks ADD COLUMN ${col}`).catch(() => { /* already there */ });
    }
    return d;
  });
  return dbPromise;
}

export type Deck = { id: number; name: string; newPerDay: number; newDay: string | null; newDone: number; revDay: string | null; revDone: number; lang: string | null };
export const deckLang = (d: Pick<Deck, 'lang'>) => d.lang ?? 'Japanese';
export type CardRow = { id: number; nid: number; did: number; ord: number; suspended: number; newPos: number; due: number; state: number; fsrs: string };

// limits come from Settings → Kanji (the deck's own limit is kept from the import but not used)
export const newLeft = (d: Deck, now: number) => getSettings().kanji.newPerDay - (d.newDay === ankiDayKey(now) ? d.newDone : 0);
export const reviewLeft = (d: Deck, now: number) => getSettings().kanji.reviewsPerDay - (d.revDay === ankiDayKey(now) ? d.revDone : 0);
/** Mature like Anki: 21 days of stability or more. */
export const isMature = (row: CardRow) => row.state === 2 && parseFsrs(row.fsrs).stability >= 21;
export const toQueue = (c: CardRow): QueueCard => ({ id: c.id, newPos: c.newPos, suspended: !!c.suspended, state: c.state, due: c.due });

export function parseFsrs(json: string): FsrsCard {
  const j = JSON.parse(json);
  return { ...j, dueAt: new Date(j.dueAt), lastReviewAt: j.lastReviewAt ? new Date(j.lastReviewAt) : null };
}

export async function answerCard(row: CardRow, deck: Deck, grade: Grade) {
  const now = Date.now();
  const { card } = (await scheduler()).review({ card: parseFsrs(row.fsrs), now: new Date(now), grade });
  const d = await db();
  await d.runAsync('UPDATE cards SET fsrs = ?, due = ?, state = ? WHERE id = ?',
    JSON.stringify(card), card.dueAt.getTime(), card.state, row.id);
  if (row.state === 0) {
    const today = ankiDayKey(now);
    await d.runAsync('UPDATE decks SET newDay = ?, newDone = ? WHERE id = ?',
      today, (deck.newDay === today ? deck.newDone : 0) + 1, deck.id);
  } else if (row.state === 2) {
    const today = ankiDayKey(now);
    await d.runAsync('UPDATE decks SET revDay = ?, revDone = ? WHERE id = ?',
      today, (deck.revDay === today ? deck.revDone : 0) + 1, deck.id);
  }
}

/** Forgets every review of a deck (a deck shared with someone else's progress): all its cards become new. */
export async function resetDeck(deckId: number) {
  const now = Date.now();
  const sched = await scheduler();
  const d = await db();
  // shortcut: new cards follow note creation order; Anki's own new-card order is lost once a card was reviewed
  const cards = await d.getAllAsync<{ id: number }>('SELECT id FROM cards WHERE did = ? ORDER BY nid, ord', deckId);
  await d.withTransactionAsync(async () => {
    let pos = 1;
    for (const c of cards) {
      const fsrs = sched.newCard({ now: new Date(now), cardId: c.id });
      await d.runAsync('UPDATE cards SET newPos = ?, due = ?, state = 0, fsrs = ? WHERE id = ?', pos++, now, JSON.stringify(fsrs), c.id);
    }
    await d.runAsync('UPDATE decks SET newDay = NULL, newDone = 0, revDay = NULL, revDone = 0 WHERE id = ?', deckId);
  });
}

/** Words of the deck's mature cards (see withFurigana). */
export async function matureWords(deckId: number) {
  const d = await db();
  const rows = await d.getAllAsync<CardRow & { mid: number; flds: string }>(
    'SELECT c.*, n.mid, n.flds FROM cards c JOIN notes n ON n.id = c.nid WHERE c.did = ? AND c.state = 2', deckId);
  const types = new Map<number, NoteType | null>();
  const words = new Set<string>();
  for (const r of rows.filter(isMature)) {
    if (!types.has(r.mid)) {
      const t = await d.getFirstAsync<{ json: string }>('SELECT json FROM notetypes WHERE id = ?', r.mid);
      types.set(r.mid, t ? JSON.parse(t.json) : null);
    }
    const nt = types.get(r.mid);
    const w = nt && questionWord(nt, r.flds.split('\x1f'), r.ord);
    if (w) words.add(w);
  }
  return [...words];
}

// ---------- Import .apkg ----------

const safeMediaName = (name: string) => !!name && !/[\\/]/.test(name) && !name.startsWith('.');
const MEDIA_BATCH = 200; // on décompresse les médias par lots pour limiter la mémoire

export async function importApkg(apkg: Uint8Array, lang: string, onProgress?: (msg: string) => void) {
  const meta = unzipSync(apkg, { filter: (f) => !/^\d+$/.test(f.name) }); // tout sauf les médias
  const raw = meta['collection.anki21b']
    ? decompress(meta['collection.anki21b']) // format récent : zstd
    : meta['collection.anki21'] ?? meta['collection.anki2'];
  if (!raw) throw new Error('This file is not an Anki deck package (.apkg).');

  onProgress?.('Reading cards…');
  const src = await SQLite.deserializeDatabaseAsync(prepareCollection(raw));
  let col;
  try {
    col = await readCollection((sql) => src.getAllAsync(sql));
  } finally {
    await src.closeAsync();
  }

  const mediaRaw = meta['media'];
  const mediaIndex: Record<string, string> = !mediaRaw ? {}
    : isZstd(mediaRaw) ? parseMediaIndex(decompress(mediaRaw))
    : JSON.parse(strFromU8(mediaRaw));
  prepareMedia();
  const entries = Object.entries(mediaIndex);
  let mediaCount = 0;
  for (let i = 0; i < entries.length; i += MEDIA_BATCH) {
    onProgress?.(`Media: ${i}/${entries.length}`);
    const batch = new Map(entries.slice(i, i + MEDIA_BATCH));
    const files = unzipSync(apkg, { filter: (f) => batch.has(f.name) });
    for (const [zipName, data] of Object.entries(files)) {
      const name = batch.get(zipName)!;
      if (!safeMediaName(name)) continue; // nom venant du fichier : pas de chemin
      await saveMedia(name, isZstd(data) ? decompress(data) : data);
      mediaCount++;
    }
  }

  onProgress?.('Saving…');
  const sched = await scheduler();
  const now = Date.now();
  const usedDecks = new Set(col.cards.map((c) => c.did));
  const d = await db();
  await d.withTransactionAsync(async () => {
    for (const id of usedDecks) {
      const deck = col.decks.get(id);
      await d.runAsync(
        `INSERT INTO decks (id, name, newPerDay, newDone, lang) VALUES (?, ?, ?, 0, ?)
         ON CONFLICT(id) DO UPDATE SET name = excluded.name, newPerDay = excluded.newPerDay, lang = excluded.lang`,
        id, deck?.name ?? `Paquet ${id}`, deck?.perDay ?? 20, lang);
    }
    for (const nt of col.noteTypes) {
      await d.runAsync('INSERT OR REPLACE INTO notetypes (id, json) VALUES (?, ?)', nt.id, JSON.stringify(nt));
    }
    const noteStmt = await d.prepareAsync('INSERT OR REPLACE INTO notes (id, mid, flds) VALUES (?, ?, ?)');
    const cardStmt = await d.prepareAsync(
      'INSERT OR REPLACE INTO cards (id, nid, did, ord, suspended, newPos, due, state, fsrs) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
    try {
      for (const n of col.notes) await noteStmt.executeAsync(n.id, n.mid, n.flds);
      for (const c of col.cards) {
        const base = sched.newCard({ now: new Date(now), cardId: c.id });
        const fsrs = ankiToFsrs(c, col.crt, col.last.get(c.id), base, now) as FsrsCard;
        await cardStmt.executeAsync(c.id, c.nid, c.did, c.ord, c.queue === -1 ? 1 : 0,
          c.type === 0 ? c.due : 0, fsrs.dueAt.getTime(), fsrs.state, JSON.stringify(fsrs));
      }
    } finally {
      await noteStmt.finalizeAsync();
      await cardStmt.finalizeAsync();
    }
  });
  return { decks: usedDecks.size, cards: col.cards.length, media: mediaCount };
}

export type KanjiStats = { notes: number; known: number; mature: number; learning: number; fresh: number; due: number };

/** Counts for the Stats tab. A note is known once one of its cards has graduated (review state), mature from 21 days of stability, like Anki. */
export async function kanjiStats(now = Date.now()): Promise<KanjiStats> {
  const d = await db();
  const r = await d.getFirstAsync<KanjiStats>(`SELECT
      COUNT(DISTINCT nid) AS notes,
      COUNT(DISTINCT CASE WHEN state IN (2, 3) THEN nid END) AS known,
      COUNT(DISTINCT CASE WHEN state = 2 AND json_extract(fsrs, '$.stability') >= 21 THEN nid END) AS mature,
      COALESCE(SUM(state IN (1, 3)), 0) AS learning,
      COALESCE(SUM(state = 0), 0) AS fresh,
      COALESCE(SUM(state != 0 AND due <= ?), 0) AS due
    FROM cards WHERE suspended = 0`, now);
  return r ?? { notes: 0, known: 0, mature: 0, learning: 0, fresh: 0, due: 0 };
}
