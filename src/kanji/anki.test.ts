import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DefaultScheduler, Rating } from 'ts-fsrs';
import {
  renderTemplate, extractAudio, renderCard, questionWord, ankiToFsrs, pickNext, deckCounts, formatInterval, dayCutoff,
  parseMediaIndex, prepareCollection,
  type NoteType, type QueueCard,
} from './anki.ts';

test('rendu des modèles : champs, sections, filtres furigana', () => {
  const f = { Kanji: '漢字', Reading: '漢字[かんじ]', Note: '' };
  assert.equal(renderTemplate('{{Kanji}}', f), '漢字');
  assert.equal(renderTemplate('{{furigana:Reading}}', f), '<ruby><rb>漢字</rb><rt>かんじ</rt></ruby>');
  assert.equal(renderTemplate('{{kana:Reading}}', f), 'かんじ');
  assert.equal(renderTemplate('{{kanji:Reading}}', f), '漢字');
  assert.equal(renderTemplate('{{#Note}}N{{/Note}}{{^Note}}vide{{/Note}}', f), 'vide');
  assert.equal(renderTemplate('{{FrontSide}}<hr id=answer>', f, 'Q'), 'Q<hr id=answer>');
  assert.equal(renderTemplate('{{Inconnu}}', f), '');
});

test('sons et synthèse vocale extraits dans l\'ordre', () => {
  const { audio, html } = extractAudio('a[sound:x.mp3]b[anki:tts lang=ja_JP]猫[/anki:tts]');
  assert.deepEqual(audio, [{ kind: 'file', name: 'x.mp3' }, { kind: 'tts', lang: 'ja-JP', text: '猫' }]);
  assert.ok(!html.includes('[sound:'));
  const tts = renderTemplate('{{tts ja_JP voices=Apple_Kyoko:Kanji}}', { Kanji: '<b>猫</b>' });
  assert.equal(tts, '[anki:tts lang=ja_JP]猫[/anki:tts]');
});

test('le verso ne relit que ses propres sons', () => {
  const nt: NoteType = {
    id: 1, name: 'Basic', css: '', fields: ['Front', 'Audio'],
    templates: [{ ord: 0, name: 'C1', qfmt: '{{Front}}', afmt: '{{FrontSide}}<hr>{{Audio}}' }],
  };
  const c = renderCard(nt, ['[sound:q.mp3]猫', '[sound:a.mp3]'], 0);
  assert.deepEqual(c.frontAudio, [{ kind: 'file', name: 'q.mp3' }]);
  assert.deepEqual(c.backAudio, [{ kind: 'file', name: 'a.mp3' }]);
});

test('import : la date d\'échéance Anki est conservée et FSRS peut planifier la suite', async () => {
  const s = await DefaultScheduler({ version: 'FSRS-6', enableFuzz: false });
  const now = new Date(2026, 11, 22, 12).getTime();
  const crt = new Date(2025, 0, 1, 4).getTime() / 1000;
  const base = s.newCard({ now: new Date(now), cardId: 7 });
  const row = { id: 7, nid: 1, did: 1, ord: 0, type: 2, queue: 2, due: 720, ivl: 30, reps: 6, lapses: 1, data: '' };
  const card = ankiToFsrs(row, crt, undefined, base, now);
  assert.equal(card.dueAt.getTime(), (crt + 720 * 86400) * 1000);
  assert.equal(card.stability, 30);
  const fsrsData = ankiToFsrs({ ...row, data: '{"s":42.5,"d":6.1}' }, crt, undefined, base, now);
  assert.equal(fsrsData.stability, 42.5);
  const next = s.review({ card: card as typeof base, now: new Date(now), grade: Rating.Good }).card;
  assert.ok(next.dueAt.getTime() > now + 30 * 86_400_000, 'une révision réussie allonge l\'intervalle');
  const neuf = ankiToFsrs({ ...row, type: 0, queue: 0, due: 3 }, crt, undefined, base, now);
  assert.equal(neuf.state, 0);
});

test('file de révision dans l\'ordre d\'Anki', () => {
  const now = new Date(2026, 11, 22, 12).getTime();
  const c = (id: number, state: number, due: number, newPos = 0): QueueCard => ({ id, state, due, newPos, suspended: false });
  const cards = [c(1, 0, 0, 2), c(2, 0, 0, 1), c(3, 2, now + 3600_000), c(4, 1, now + 5 * 60_000), c(5, 1, now - 1000)];
  assert.equal(pickNext(cards, now, 20)?.id, 5); // apprentissage échu d'abord
  const sans5 = cards.filter((x) => x.id !== 5);
  assert.equal(pickNext(sans5, now, 20)?.id, 3); // puis révision du jour
  const nouvelles = sans5.filter((x) => x.id !== 3);
  assert.equal(pickNext(nouvelles, now, 20)?.id, 2); // puis nouvelle carte (position la plus basse)
  assert.equal(pickNext(nouvelles, now, 0)?.id, 4); // limite atteinte : apprentissage anticipé
  assert.equal(pickNext([c(9, 2, dayCutoff(now) + 1)], now, 20), null);
  assert.deepEqual(deckCounts(cards, now, 1), { newCount: 1, learn: 2, review: 1 });
  assert.equal(pickNext(sans5, now, 20, 0)?.id, 2); // review limit reached: new cards come next
  assert.deepEqual(deckCounts(cards, now, 1, 0), { newCount: 1, learn: 2, review: 0 });
});

test('furigana on the question side', () => {
  const nt: NoteType = {
    id: 1, name: 'Core', css: '', fields: ['Word', 'WordReading', 'Expression', 'Reading'],
    templates: [{ ord: 0, name: 'R', qfmt: '{{Word}}|{{Expression}}|{{kanji:Reading}}', afmt: '{{furigana:Reading}}' }],
  };
  const f = ['話', '話[はなし]', '<b>話</b>はいい一つ雨だ。', '<b>話</b>はいい 一[ひと]つ 雨[あめ]だ。'];
  const rb = (b: string, r: string) => `<ruby><rb>${b}</rb><rt>${r}</rt></ruby>`;
  assert.equal(renderCard(nt, f, 0).front, '話|<b>話</b>はいい一つ雨だ。|<b>話</b>はいい一つ雨だ。');
  // the word to guess never gets readings; the other words do
  assert.equal(renderCard(nt, f, 0, true).front, `話|<b>話</b>はいい${rb('一', 'ひと')}つ${rb('雨', 'あめ')}だ。|<b>話</b>はいい${rb('一', 'ひと')}つ${rb('雨', 'あめ')}だ。`);
  // kanji of mature words lose their readings
  assert.equal(renderCard(nt, f, 0, true, ['大雨']).front, `話|<b>話</b>はいい${rb('一', 'ひと')}つ雨だ。|<b>話</b>はいい${rb('一', 'ひと')}つ雨だ。`);
  assert.equal(questionWord(nt, f, 0), '話');
});

test('format récent : index des médias en protobuf et collation unicase', () => {
  const str = (field: number, s: string) => { const b = new TextEncoder().encode(s); return [field * 8 + 2, b.length, ...b]; };
  const entry = (name: string) => { const inner = [...str(1, name), 2 * 8, 42]; return [1 * 8 + 2, inner.length, ...inner]; };
  const idx = parseMediaIndex(new Uint8Array([...entry('a.mp3'), ...entry('b.jpg')]));
  assert.deepEqual(idx, { '0': 'a.mp3', '1': 'b.jpg' });
  const patched = new TextDecoder().decode(prepareCollection(new TextEncoder().encode('name text COLLATE unicase, x')));
  assert.equal(patched, 'name text COLLATE nocase , x');
  const header = new Uint8Array(100);
  header[18] = header[19] = 2; // collection Anki en mode WAL
  const fixed = prepareCollection(header);
  assert.deepEqual([fixed[18], fixed[19]], [1, 1], 'passe en journal classique');
  assert.equal(header[18], 2, "l'original n'est pas modifié");
});

test('format des intervalles', () => {
  assert.equal(formatInterval(30_000), '<1m');
  assert.equal(formatInterval(10 * 60_000), '10m');
  assert.equal(formatInterval(3 * 86_400_000), '3d');
  assert.equal(formatInterval(60 * 86_400_000), '2mo');
  assert.equal(formatInterval(400 * 86_400_000), '1.1y');
});
