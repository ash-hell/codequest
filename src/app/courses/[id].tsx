// Edit an imported course: title, description, color, lesson order; full JSON for everything else; export; delete.
import * as Clipboard from 'expo-clipboard';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { BigButton, Card, Icon, mono } from '../../components/ui';
import { CourseError, normalizeCourse, parseCourse } from '../../lib/course-import';
import { moduleIds, deleteCourse, saveCourse, useCourseState } from '../../lib/course-store';
import { inset, raised, themed, usePalette } from '../../lib/theme';
import type { Course } from '../../lib/types';

const useStyles = themed((p) => StyleSheet.create({
  section: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase', marginLeft: 4, marginTop: 8 },
  label: { fontSize: 13, color: p.secondary },
  field: { ...inset(p), borderRadius: 14, padding: 14, fontSize: 17, color: p.text, outlineWidth: 0, outlineColor: 'transparent' },
  json: { ...inset(p), borderRadius: 14, padding: 14, minHeight: 240, maxHeight: 420, fontFamily: mono, fontSize: 12, color: p.text, textAlignVertical: 'top', outlineWidth: 0, outlineColor: 'transparent' },
  unit: { fontSize: 13, fontWeight: '600', color: p.secondary, marginTop: 6 },
  lesson: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44 },
  lessonTitle: { flex: 1, fontSize: 16, color: p.text },
  tool: { ...raised(p, 3), width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  error: { fontSize: 15, color: p.danger },
  note: { fontSize: 13, color: p.secondary },
}));

/** Moves item i of an array by delta (-1 = up, +1 = down). */
function move<T>(items: T[], i: number, delta: number) {
  const j = i + delta;
  if (j < 0 || j >= items.length) return items;
  const copy = [...items];
  [copy[i], copy[j]] = [copy[j], copy[i]];
  return copy;
}

export default function EditCourse() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = usePalette();
  const s = useStyles();
  const stored = useCourseState().custom.find((c) => c.id === id);
  // edits in progress; until the first edit, the saved course (which may still be loading) is shown
  const [edited, setEdited] = useState<Course | undefined>(undefined);
  const draft = edited ?? stored;
  const setDraft = setEdited;
  const [json, setJson] = useState<string | null>(null); // null = JSON editor closed
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!draft) return <Text style={{ padding: 20, color: p.text }}>Course not found</Text>;
  const changed = edited !== undefined && JSON.stringify(edited) !== JSON.stringify(stored);

  function save() {
    try {
      let next = draft!;
      if (json !== null) next = parseCourse(json, moduleIds().filter((b) => b !== draft!.id));
      next = { ...normalizeCourse(next, moduleIds()), id: draft!.id }; // checks again, keeps the id (progress is stored by id)
      saveCourse(next);
      setDraft(next);
      setJson(null);
      setError(null);
    } catch (e) {
      setError(e instanceof CourseError ? e.message : String(e));
    }
  }

  const setUnits = (units: Course['units']) => setDraft({ ...draft, units: units.filter((u) => u.lessons.length) });

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 12 }} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: 'Edit course' }} />

      <Text style={s.section}>About</Text>
      <Card style={{ gap: 10 }}>
        <Text style={s.label}>Title</Text>
        <TextInput style={s.field} value={draft.title} onChangeText={(title) => setDraft({ ...draft, title })} accessibilityLabel="Title" />
        <Text style={s.label}>Description</Text>
        <TextInput style={s.field} value={draft.tagline} onChangeText={(tagline) => setDraft({ ...draft, tagline })} multiline accessibilityLabel="Description" />
        <Text style={s.label}>Icon color (hex)</Text>
        <TextInput style={s.field} value={draft.color} onChangeText={(color) => setDraft({ ...draft, color })} autoCapitalize="none" accessibilityLabel="Icon color" />
      </Card>

      <Text style={s.section}>Lessons</Text>
      <Card style={{ gap: 2 }}>
        {draft.units.map((unit, u) => (
          <View key={unit.id}>
            <Text style={s.unit}>{unit.title}</Text>
            {unit.lessons.map((lesson, l) => {
              const update = (lessons: typeof unit.lessons) =>
                setUnits(draft.units.map((x, i) => (i === u ? { ...x, lessons } : x)));
              return (
                <View key={lesson.id} style={s.lesson}>
                  <Text style={s.lessonTitle} numberOfLines={2}>{lesson.title}</Text>
                  <Pressable style={s.tool} onPress={() => update(move(unit.lessons, l, -1))} accessibilityLabel={`Move ${lesson.title} up`}>
                    <Icon name="chevron-up" size={18} color={p.secondary} />
                  </Pressable>
                  <Pressable style={s.tool} onPress={() => update(move(unit.lessons, l, 1))} accessibilityLabel={`Move ${lesson.title} down`}>
                    <Icon name="chevron-down" size={18} color={p.secondary} />
                  </Pressable>
                  <Pressable style={s.tool} onPress={() => update(unit.lessons.filter((x) => x !== lesson))} accessibilityLabel={`Remove ${lesson.title}`}>
                    <Icon name="trash-outline" size={18} color={p.danger} />
                  </Pressable>
                </View>
              );
            })}
          </View>
        ))}
      </Card>

      <Text style={s.section}>Content</Text>
      {json === null ? (
        <BigButton title="Edit the JSON" color={p.accent} variant="plain" onPress={() => setJson(JSON.stringify(draft, null, 2))} />
      ) : (
        <TextInput
          style={s.json}
          value={json}
          onChangeText={setJson}
          multiline
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          keyboardAppearance={p.dark ? 'dark' : 'light'}
          accessibilityLabel="Course JSON"
        />
      )}
      {error && <Text style={s.error}>{error}</Text>}
      <BigButton title="Save" color={p.accent} disabled={!changed && json === null} onPress={save} />

      <Text style={s.section}>Share</Text>
      <BigButton
        title={copied ? 'JSON copied' : 'Copy the course as JSON'}
        color={p.accent}
        variant="plain"
        onPress={async () => { await Clipboard.setStringAsync(JSON.stringify(stored, null, 2)); setCopied(true); }}
      />
      <Text style={s.note}>Paste it into an AI to extend the course, then import its answer: it replaces this course.</Text>

      <BigButton
        title={confirmDelete ? 'Tap again to delete for good' : 'Delete the course'}
        color={p.danger}
        variant={confirmDelete ? 'filled' : 'plain'}
        onPress={() => {
          if (!confirmDelete) return setConfirmDelete(true);
          deleteCourse(draft.id);
          router.back();
        }}
      />
    </ScrollView>
  );
}
