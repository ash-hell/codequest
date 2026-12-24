// Languages: one entry per language taught by a course or by an imported Anki deck.
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EmptyCourses } from '../../components/CourseCards';
import { Icon, safeIcon } from '../../components/ui';
import { useCourses } from '../../lib/course-store';
import { raised, themed, usePalette } from '../../lib/theme';
import { db, deckLang } from '../../kanji/store';

const useStyles = themed((p) => StyleSheet.create({
  card: { ...raised(p), flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, borderRadius: 22 },
  badge: { ...raised(p, 4), width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontSize: 17, fontWeight: '600', color: p.text },
  caption: { fontSize: 13, color: p.secondary },
}));

export default function Languages() {
  const p = usePalette();
  const s = useStyles();
  const courses = useCourses().filter((c) => c.category === 'language' && c.language);
  const [deckLangs, setDeckLangs] = useState<string[]>([]);
  useFocusEffect(useCallback(() => {
    db().then((d) => d.getAllAsync<{ lang: string | null }>('SELECT DISTINCT lang FROM decks'))
      .then((rows) => setDeckLangs(rows.map(deckLang)), () => setDeckLangs([])); // no SQLite (some browsers)
  }, []));
  const langs = [...new Set([...courses.map((c) => c.language!), ...deckLangs])].sort();

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 18 }}>
      {langs.length === 0 && <EmptyCourses />}
      {langs.map((lang) => {
        const own = courses.filter((c) => c.language === lang);
        return (
          <Pressable key={lang} accessibilityRole="button" accessibilityLabel={lang}
            onPress={() => router.push({ pathname: '/language/[name]', params: { name: lang } })}
            style={({ pressed }) => [s.card, pressed && { opacity: 0.8 }]}>
            <View style={s.badge}>
              <Icon name={safeIcon(own[0]?.icon ?? 'language')} size={26} color={own[0]?.color ?? p.accent} />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={s.title}>{lang}</Text>
              <Text style={s.caption}>{own.length} course{own.length === 1 ? '' : 's'}{deckLangs.includes(lang) ? ' · Anki decks' : ''}</Text>
            </View>
            <Icon name="chevron-forward" size={18} color={p.tertiary} />
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
