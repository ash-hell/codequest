// Manage courses: download, update or remove the course modules, edit imported courses, import a new one.
import { router, Stack } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BigButton, Card, Icon, safeIcon } from '../../components/ui';
import { installModule, removeModule, useCourseState } from '../../lib/course-store';
import { downloadModule, fetchCatalog, type CatalogEntry } from '../../lib/modules';
import { lessonsOf, type Course } from '../../lib/types';
import { themed, usePalette } from '../../lib/theme';

const useStyles = themed((p) => StyleSheet.create({
  section: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase', marginLeft: 4, marginTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 6 },
  separator: { borderTopWidth: StyleSheet.hairlineWidth, borderColor: p.shadowDark },
  title: { fontSize: 17, color: p.text },
  meta: { fontSize: 13, color: p.secondary },
  empty: { fontSize: 15, color: p.secondary, lineHeight: 21 },
  action: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
}));

const LABEL = { code: 'Code', language: 'Language', other: 'Other' } as const;

export default function ManageCourses() {
  const p = usePalette();
  const s = useStyles();
  const { modules, custom } = useCourseState();
  const [catalog, setCatalog] = useState<CatalogEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const refresh = useCallback(() => {
    fetchCatalog().then(setCatalog, (e: Error) => setError(e.message));
  }, []);
  useEffect(refresh, [refresh]);

  async function install(id: string) {
    setBusy(id);
    try {
      await installModule(await downloadModule(id));
    } catch (e) {
      Alert.alert('Download failed', (e as Error).message);
    } finally {
      setBusy(null);
    }
  }
  function remove(c: { id: string; title: string }) {
    Alert.alert(`Remove ${c.title}?`, 'You can download it again later; your progress is kept.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeModule(c.id) },
    ]);
  }

  // offline: the installed modules are still listed, so they can be removed
  const entries: (CatalogEntry | Course)[] = [...(catalog ?? []), ...modules.filter((m) => !catalog?.some((e) => e.id === m.id))];
  const sorted = [...entries].sort((a, b) => (a.category ?? 'code').localeCompare(b.category ?? 'code') || a.order - b.order);

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 12 }}>
      <Stack.Screen options={{ title: 'Courses' }} />
      <Text style={s.section}>Available courses</Text>
      <Card style={{ paddingVertical: 8 }}>
        {!catalog && !error && <ActivityIndicator style={{ padding: 16 }} color={p.accent} accessibilityLabel="Loading the catalog" />}
        {error && (
          <Pressable onPress={() => { setError(null); refresh(); }} accessibilityRole="button" style={{ paddingVertical: 10, gap: 4 }}>
            <Text style={s.empty}>{error}</Text>
            <Text style={[s.empty, { color: p.accent }]}>Try again</Text>
          </Pressable>
        )}
        {sorted.map((e, i) => {
          const mine = modules.find((m) => m.id === e.id);
          const lessons = 'lessons' in e ? e.lessons : lessonsOf(e).length;
          const outdated = !!mine && !!catalog && 'size' in e && mine.version !== e.version;
          return (
            <View key={e.id} style={[s.row, (i > 0 || !!error) && s.separator]}>
              <Icon name={safeIcon(e.icon)} size={24} color={e.color} />
              <View style={{ flex: 1 }}>
                <Text style={s.title}>{e.title}</Text>
                <Text style={s.meta}>
                  {e.language ?? LABEL[e.category ?? 'code']} · {lessons} lessons{'size' in e && !mine ? ` · ${Math.ceil(e.size / 1024)} KB` : ''}
                  {outdated ? ' · update available' : mine ? ' · installed' : ''}
                </Text>
              </View>
              {busy === e.id ? <ActivityIndicator color={p.accent} style={s.action} /> : (
                <>
                  {(!mine || outdated) && catalog && (
                    <Pressable onPress={() => install(e.id)} accessibilityRole="button" accessibilityLabel={`${mine ? 'Update' : 'Download'} ${e.title}`} hitSlop={6} style={s.action}>
                      <Icon name={mine ? 'refresh-circle-outline' : 'cloud-download-outline'} size={26} color={p.accent} />
                    </Pressable>
                  )}
                  {mine && (
                    <Pressable onPress={() => remove(e)} accessibilityRole="button" accessibilityLabel={`Remove ${e.title}`} hitSlop={6} style={s.action}>
                      <Icon name="trash-outline" size={22} color={p.danger} />
                    </Pressable>
                  )}
                </>
              )}
            </View>
          );
        })}
      </Card>
      <Text style={[s.meta, { marginLeft: 4 }]}>Courses are downloaded separately from the app, so each person keeps only the ones they want. Removing a course keeps your progress.</Text>

      <Text style={s.section}>My courses</Text>
      <Card style={{ paddingVertical: 8 }}>
        {custom.length ? custom.map((course, i) => (
          <Pressable key={course.id} onPress={() => router.push({ pathname: '/courses/[id]', params: { id: course.id } })}
            accessibilityRole="button" accessibilityHint="Edit this course" style={[s.row, i > 0 && s.separator]}>
            <Icon name={safeIcon(course.icon)} size={24} color={course.color} />
            <View style={{ flex: 1 }}>
              <Text style={s.title}>{course.title}</Text>
              <Text style={s.meta}>{lessonsOf(course).length} lesson{lessonsOf(course).length === 1 ? '' : 's'}</Text>
            </View>
            <Icon name="chevron-forward" size={18} color={p.tertiary} />
          </Pressable>
        )) : (
          <Text style={[s.empty, { paddingVertical: 10 }]}>
            No course yet. Ask any AI (ChatGPT, Gemini, Claude…) to write one with the prompt from “Import a course”, then
            paste its answer.
          </Text>
        )}
      </Card>
      <BigButton title="Import a course" color={p.accent} variant="plain" onPress={() => router.push('/courses/import')} />
    </ScrollView>
  );
}
