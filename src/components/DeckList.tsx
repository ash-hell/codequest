// A language's exercises: its Anki decks (spaced repetition) and, for Japanese, the JLPT grammar tests.
import * as DocumentPicker from 'expo-document-picker';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { BigButton, Icon } from './ui';
import { raised, themed, usePalette } from '../lib/theme';
import { useCourses } from '../lib/course-store';
import { useProgress } from '../lib/progress';
import { deckCounts } from '../kanji/anki';
import { readPicked } from '../kanji/media';
import { db, deckLang, importApkg, newLeft, reviewLeft, toQueue, type CardRow, type Deck } from '../kanji/store';

type DeckSummary = Deck & { newCount: number; learn: number; review: number };

export function DeckList({ lang }: { lang: string }) {
  const p = usePalette();
  const s = useStyles();
  const [decks, setDecks] = useState<DeckSummary[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const pr = useProgress();
  const tested = useCourses().filter((c) => c.language === lang && c.tests);

  const load = useCallback(async () => {
    const d = await db();
    const all = (await d.getAllAsync<Deck>('SELECT * FROM decks ORDER BY name')).filter((x) => deckLang(x) === lang);
    const now = Date.now();
    const out: DeckSummary[] = [];
    for (const deck of all) {
      const cards = await d.getAllAsync<CardRow>('SELECT id, newPos, suspended, state, due FROM cards WHERE did = ?', deck.id);
      out.push({ ...deck, ...deckCounts(cards.map(toQueue), now, newLeft(deck, now), reviewLeft(deck, now)) });
    }
    setDecks(out);
  }, [lang]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  async function pick() {
    const res = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true });
    if (res.canceled) return;
    setBusy(true);
    setMessage(null);
    try {
      const r = await importApkg(await readPicked(res.assets[0]), lang, setMessage);
      setMessage(`Imported ${r.cards} cards, ${r.decks} deck(s), ${r.media} media files.`);
      await load();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={{ gap: 16 }}>
      {decks?.length === 0 && (
        <Text style={s.empty}>
          No decks yet. In Anki, choose Export → “Anki Deck Package (.apkg)”, tick “Include scheduling information”
          and “Include media”, then import the file here.
        </Text>
      )}
      {decks?.map((d) => (
        <Pressable
          key={d.id}
          accessibilityRole="button"
          accessibilityLabel={`${d.name}: ${d.newCount} new, ${d.learn} learning, ${d.review} to review`}
          onPress={() => router.push({ pathname: '/review/[deckId]', params: { deckId: String(d.id) } })}
          style={({ pressed }) => [s.deck, pressed && { opacity: 0.8 }]}
        >
          <Text style={s.name} numberOfLines={2}>{d.name}</Text>
          <Text style={[s.count, { color: p.dark ? '#4C9EFF' : '#0060DF' }]}>{d.newCount}</Text>
          <Text style={[s.count, { color: p.danger }]}>{d.learn}</Text>
          <Text style={[s.count, { color: p.success }]}>{d.review}</Text>
          <Icon name="chevron-forward" size={18} color={p.tertiary} />
        </Pressable>
      ))}
      {busy ? <ActivityIndicator size="large" color={p.accent} accessibilityLabel="Importing" /> : <BigButton title="Import an Anki deck (.apkg)" color={p.accent} variant="plain" onPress={pick} />}
      {message && <Text style={s.message}>{message}</Text>}

      {tested.map((c) => (
        <View key={c.id} style={{ gap: 16 }}>
          <Text style={s.section}>{c.tests!.title}</Text>
          <Text style={s.empty}>20 questions drawn at random from each level: new sentences and options every time.</Text>
          <View style={s.levels}>
            {c.tests!.levels.map(({ level }) => {
              const best = pr.jlpt[`${c.id}/${level}`];
              return (
                <Pressable key={level} onPress={() => router.push({ pathname: '/test/[course]', params: { course: c.id, level } })}
                  accessibilityRole="button" accessibilityLabel={`${level} test${best !== undefined ? `, best ${best}%` : ''}`}
                  style={({ pressed }) => [s.level, pressed && { opacity: 0.8 }]}>
                  <Text style={[s.name, { color: p.accent }]}>{level}</Text>
                  <Text style={s.best}>{best !== undefined ? `Best ${best}%` : 'Start'}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const useStyles = themed((p) => StyleSheet.create({
  empty: { color: p.secondary, fontSize: 15, lineHeight: 21 },
  deck: { ...raised(p), flexDirection: 'row', alignItems: 'center', gap: 12, padding: 18, borderRadius: 20 },
  name: { flex: 1, fontSize: 17, fontWeight: '600', color: p.text },
  count: { minWidth: 32, textAlign: 'right', fontWeight: '600', fontSize: 17 },
  message: { textAlign: 'center', color: p.secondary, fontSize: 15 },
  section: { fontSize: 22, fontWeight: '700', color: p.text, marginTop: 12 },
  levels: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  level: { ...raised(p), flexGrow: 1, flexBasis: '40%', alignItems: 'center', gap: 4, paddingVertical: 16, borderRadius: 20 },
  best: { fontSize: 13, color: p.secondary },
}));
