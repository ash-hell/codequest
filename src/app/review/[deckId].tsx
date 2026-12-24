import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Rating, type Grade } from 'ts-fsrs';
import { deckCounts, formatInterval, pickNext, renderCard, type NoteType } from '../../kanji/anki';
import { playAll, stopAudio } from '../../kanji/audio';
import { HtmlView } from '../../components/HtmlView';
import { KanjiOptions } from '../../components/KanjiOptions';
import { Icon } from '../../components/ui';
import { getSettings, raised, themed, usePalette, useSettings, type Palette } from '../../lib/theme';
import { imageSrc } from '../../kanji/media';
import {
  answerCard, db, matureWords, newLeft, parseFsrs, resetDeck, reviewLeft, scheduler, toQueue, type CardRow, type Deck,
} from '../../kanji/store';

const BUTTONS: { grade: Grade; label: string; color: (p: Palette) => string }[] = [
  { grade: Rating.Again, label: 'Again', color: (p) => p.danger },
  { grade: Rating.Hard, label: 'Hard', color: (p) => p.secondary },
  { grade: Rating.Good, label: 'Good', color: (p) => p.success },
  { grade: Rating.Easy, label: 'Easy', color: (p) => (p.dark ? '#4C9EFF' : '#0060DF') },
];

/** Replaces the deck's local images with a source the card view can read. */
async function inlineImages(html: string) {
  const names = [...html.matchAll(/src=["']([^"':]+)["']/g)].map((m) => m[1]);
  for (const name of new Set(names)) {
    const src = await imageSrc(decodeURIComponent(name));
    if (src) html = html.split(`"${name}"`).join(`"${src}"`);
  }
  return html;
}

// plain Japanese sans-serif fonts of each system, instead of the deck's (often a serif or textbook font)
const NEUTRAL = `.card,.card *{font-family:'Hiragino Sans','Hiragino Kaku Gothic ProN','Noto Sans JP','Noto Sans CJK JP','Yu Gothic UI','Yu Gothic',Meiryo,sans-serif!important}`;

type Shown = {
  row: CardRow;
  furigana: boolean;
  front: string; back: string;
  frontAudio: ReturnType<typeof renderCard>['frontAudio'];
  backAudio: ReturnType<typeof renderCard>['backAudio'];
  css: string;
  intervals: Partial<Record<number, string>>;
};

// opened from a link (no history): go home instead of doing nothing
const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

export default function Review() {
  const p = usePalette();
  const s = useStyles();
  const { deckId } = useLocalSearchParams<{ deckId: string }>();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [shown, setShown] = useState<Shown | null | undefined>(undefined); // undefined = loading, null = done
  const [answer, setAnswer] = useState(false);
  const [counts, setCounts] = useState({ newCount: 0, learn: 0, review: 0 });
  const [options, setOptions] = useState(false);
  const prefs = useSettings().kanji;
  const [known, setKnown] = useState<string[] | null>(null);
  useEffect(() => { matureWords(Number(deckId)).then(setKnown, () => setKnown([])); }, [deckId]);

  const next = useCallback(async function load(): Promise<void> {
    const d = await db();
    const dk = await d.getFirstAsync<Deck>('SELECT * FROM decks WHERE id = ?', Number(deckId));
    if (!dk) return setShown(null);
    const cards = await d.getAllAsync<CardRow>('SELECT * FROM cards WHERE did = ?', dk.id);
    const now = Date.now();
    const queue = cards.map(toQueue);
    setDeck(dk);
    setCounts(deckCounts(queue, now, newLeft(dk, now), reviewLeft(dk, now)));
    const pick = pickNext(queue, now, newLeft(dk, now), reviewLeft(dk, now));
    if (!pick) return setShown(null);
    const row = cards.find((c) => c.id === pick.id)!;
    const note = await d.getFirstAsync<{ mid: number; flds: string }>('SELECT mid, flds FROM notes WHERE id = ?', row.nid);
    const ntRow = note && await d.getFirstAsync<{ json: string }>('SELECT json FROM notetypes WHERE id = ?', note.mid);
    if (!note || !ntRow) {
      // orphan note: suspend it so the queue isn't blocked
      await d.runAsync('UPDATE cards SET suspended = 1 WHERE id = ?', row.id);
      return load();
    }
    const nt = JSON.parse(ntRow.json) as NoteType;
    const f = getSettings().kanji.furigana;
    const furigana = f !== 'never';
    const r = renderCard(nt, note.flds.split('\x1f'), row.ord, furigana, f === 'immature' ? known ?? [] : undefined);
    const intervals: Shown['intervals'] = {};
    for (const p of (await scheduler()).preview({ card: parseFsrs(row.fsrs), now: new Date(now) })) {
      intervals[p.grade] = formatInterval(p.card.dueAt.getTime() - now);
    }
    setShown({
      row, furigana, css: nt.css, intervals,
      front: await inlineImages(r.front), back: await inlineImages(r.back),
      // decks like Core 2000 keep every sound on the back: the front then plays them too
      frontAudio: r.frontAudio.length ? r.frontAudio : r.backAudio, backAudio: r.backAudio,
    });
    setAnswer(false);
    const k = getSettings().kanji;
    if (k.autoplay && k.autoplayFront) playAll(r.frontAudio.length ? r.frontAudio : r.backAudio);
  }, [deckId, known]);

  useEffect(() => { if (known) next(); return stopAudio; }, [next, known]);
  // options may have changed during the review: redraw the card (furigana) and recount the limits
  const closeOptions = () => { setOptions(false); next(); };

  async function grade(g: Grade) {
    if (!shown || !deck) return;
    stopAudio();
    await answerCard(shown.row, deck, g);
    next();
  }

  function reveal() {
    setAnswer(true);
    stopAudio();
    if (shown && getSettings().kanji.autoplay) playAll(shown.backAudio);
  }
  const sounds = shown ? (answer ? shown.backAudio : shown.frontAudio) : [];
  const replay = () => { stopAudio(); playAll(sounds); };

  function reset() {
    Alert.alert('Reset this deck?', 'Every card becomes new again: all review history of this deck is lost (for example the progress of the person who shared it).', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: async () => { await resetDeck(Number(deckId)); setKnown([]); setOptions(false); } },
    ]);
  }

  const html = shown && `<!doctype html><html lang="ja"><head><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{margin:20px;font-family:-apple-system,Roboto,sans-serif;font-size:20px;text-align:center;color:${p.text};background:${p.bg}}${shown.css}${prefs.font === 'neutral' ? NEUTRAL : ''}</style></head>
<body class="card card${shown.row.ord + 1}">${answer ? shown.back : shown.front}</body></html>`;

  return (
    <SafeAreaView style={s.screen}>
      <View style={s.header}>
        <Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Close" hitSlop={8} style={s.close}>
          <Icon name="close" size={20} color={p.secondary} />
        </Pressable>
        <Text style={s.title} numberOfLines={1}>{deck?.name ?? ''}</Text>
        <Text style={[s.count, { color: p.dark ? '#4C9EFF' : '#0060DF' }]}>{counts.newCount}</Text>
        <Text style={[s.count, { color: p.danger }]}>{counts.learn}</Text>
        <Text style={[s.count, { color: p.success }]}>{counts.review}</Text>
        {sounds.length > 0 && (
          <Pressable onPress={replay} accessibilityRole="button" accessibilityLabel="Replay audio" hitSlop={8} style={s.close}>
            <Icon name="volume-high-outline" size={20} color={p.secondary} />
          </Pressable>
        )}
        <Pressable onPress={() => setOptions(true)} accessibilityRole="button" accessibilityLabel="Review options" hitSlop={8} style={s.close}>
          <Icon name="options-outline" size={20} color={p.secondary} />
        </Pressable>
      </View>

      <Modal visible={options} animationType="slide" presentationStyle="pageSheet" onRequestClose={closeOptions}>
        <View style={s.screen}>
          <View style={[s.header, { paddingVertical: 16 }]}>
            <Text style={s.title}>Review options</Text>
            <Pressable onPress={closeOptions} accessibilityRole="button" hitSlop={8} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={[s.showText, { color: p.accent }]}>Done</Text>
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 28 }}>
            <KanjiOptions />
            <Pressable onPress={reset} accessibilityRole="button" style={({ pressed }) => [s.show, { margin: 0 }, pressed && { opacity: 0.8 }]}>
              <Text style={[s.showText, { color: p.danger }]}>Reset this deck’s progress</Text>
            </Pressable>
          </ScrollView>
        </View>
      </Modal>

      {shown === null ? (
        <View style={s.done}>
          <Icon name="checkmark-circle" size={64} color={p.success} />
          <Text style={s.doneText}>Congratulations! You have finished this deck for now.</Text>
        </View>
      ) : shown && html ? (
        <>
          <HtmlView html={html} onMessage={(m) => { if (m === 'replay') replay(); }} />
          {answer ? (
            <View style={s.buttons}>
              {BUTTONS.map((b) => (
                <Pressable key={b.grade} onPress={() => grade(b.grade)} accessibilityRole="button"
                  accessibilityLabel={`${b.label}, ${shown.intervals[b.grade] ?? ''}`} style={({ pressed }) => [s.button, pressed && { opacity: 0.7 }]}>
                  <Text style={s.interval}>{shown.intervals[b.grade]}</Text>
                  <Text style={[s.label, { color: b.color(p) }]}>{b.label}</Text>
                </Pressable>
              ))}
            </View>
          ) : (
            <Pressable onPress={reveal} accessibilityRole="button" style={({ pressed }) => [s.show, pressed && { opacity: 0.8 }]}>
              <Text style={[s.showText, { color: p.accent }]}>Show answer</Text>
            </Pressable>
          )}
        </>
      ) : null}
    </SafeAreaView>
  );
}

const useStyles = themed((p) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: p.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 8 },
  close: { ...raised(p, 3), width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontWeight: '600', fontSize: 17, color: p.text },
  count: { fontWeight: '600', fontSize: 17 },
  done: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 24 },
  doneText: { fontSize: 17, textAlign: 'center', color: p.text },
  buttons: { flexDirection: 'row', gap: 10, padding: 16 },
  button: { ...raised(p, 4), flex: 1, alignItems: 'center', paddingVertical: 12, gap: 2, borderRadius: 14 },
  interval: { fontSize: 12, color: p.secondary },
  label: { fontSize: 15, fontWeight: '600' },
  show: { ...raised(p), margin: 16, minHeight: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  showText: { fontSize: 17, fontWeight: '600' },
}));
