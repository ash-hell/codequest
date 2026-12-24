// Import a course: copy the prompt for an AI, then paste its answer (or open a .json file), check and save.
import * as Clipboard from 'expo-clipboard';
import * as DocumentPicker from 'expo-document-picker';
import { router, Stack } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { BigButton, Card, mono } from '../../components/ui';
import { readPicked } from '../../kanji/media';
import { aiPrompt, CourseError, parseCourse } from '../../lib/course-import';
import { moduleIds, saveCourse, useCourseState } from '../../lib/course-store';
import { lessonsOf } from '../../lib/types';
import { inset, themed, usePalette } from '../../lib/theme';
import type { Course } from '../../lib/types';

const useStyles = themed((p) => StyleSheet.create({
  step: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase', marginLeft: 4, marginTop: 8 },
  field: { ...inset(p), borderRadius: 14, padding: 14, fontSize: 17, color: p.text, outlineWidth: 0, outlineColor: 'transparent' },
  json: { ...inset(p), borderRadius: 14, padding: 14, minHeight: 160, maxHeight: 280, fontFamily: mono, fontSize: 13, color: p.text, textAlignVertical: 'top', outlineWidth: 0, outlineColor: 'transparent' },
  body: { fontSize: 15, color: p.text, lineHeight: 21 },
  note: { fontSize: 13, color: p.secondary, lineHeight: 18 },
  row: { flexDirection: 'row', gap: 12 },
}));

export default function ImportCourse() {
  const p = usePalette();
  const s = useStyles();
  const { custom } = useCourseState();
  const [topic, setTopic] = useState('');
  const [copied, setCopied] = useState(false);
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<Course | null>(null);

  function check(value: string) {
    setText(value);
    setPreview(null);
    setError(null);
    if (!value.trim()) return;
    try {
      setPreview(parseCourse(value, moduleIds()));
    } catch (e) {
      setError(e instanceof CourseError ? e.message : String(e));
    }
  }

  async function copyPrompt() {
    await Clipboard.setStringAsync(aiPrompt(topic.trim()));
    setCopied(true);
  }

  async function openFile() {
    const res = await DocumentPicker.getDocumentAsync({ type: ['application/json', 'text/plain', '*/*'], copyToCacheDirectory: true });
    if (res.canceled) return;
    check(new TextDecoder().decode(await readPicked(res.assets[0])));
  }

  function save() {
    if (!preview) return;
    saveCourse(preview);
    router.replace({ pathname: '/course/[id]', params: { id: preview.id } });
  }

  const replaces = preview && custom.some((c) => c.id === preview.id);
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 12 }} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: 'Import a course' }} />

      <Text style={s.step}>1 · Ask an AI</Text>
      <Card style={{ gap: 12 }}>
        <Text style={s.body}>Type a topic, copy the prompt, and paste it into ChatGPT, Gemini, Claude or any AI.</Text>
        <TextInput
          style={s.field}
          value={topic}
          onChangeText={(t) => { setTopic(t); setCopied(false); }}
          placeholder="e.g. AWS basics, chess openings, Stoic philosophy"
          placeholderTextColor={p.tertiary}
          keyboardAppearance={p.dark ? 'dark' : 'light'}
          accessibilityLabel="Course topic"
        />
        <BigButton title={copied ? 'Prompt copied' : 'Copy the prompt'} color={p.accent} variant="plain" onPress={copyPrompt} />
      </Card>

      <Text style={s.step}>2 · Bring back its answer</Text>
      <Card style={{ gap: 12 }}>
        <View style={s.row}>
          <View style={{ flex: 1 }}>
            <BigButton title="Paste" color={p.accent} variant="plain" onPress={async () => check(await Clipboard.getStringAsync())} />
          </View>
          <View style={{ flex: 1 }}>
            <BigButton title="Open a file" color={p.accent} variant="plain" onPress={openFile} />
          </View>
        </View>
        <TextInput
          style={s.json}
          value={text}
          onChangeText={check}
          multiline
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          placeholder="…or type / edit the JSON here"
          placeholderTextColor={p.tertiary}
          keyboardAppearance={p.dark ? 'dark' : 'light'}
          accessibilityLabel="Course JSON"
        />
        {error && <Text style={[s.body, { color: p.danger }]}>{error}</Text>}
        {preview && (
          <View style={{ gap: 4 }}>
            <Text style={[s.body, { fontWeight: '600' }]}>{preview.title}</Text>
            <Text style={s.note}>
              {preview.units.length} units · {lessonsOf(preview).length} lessons ·{' '}
              {lessonsOf(preview).reduce((n, l) => n + l.steps.length, 0)} steps
              {replaces ? ' · replaces your course with the same name' : ''}
            </Text>
          </View>
        )}
      </Card>

      <BigButton title={replaces ? 'Replace the course' : 'Add the course'} color={p.accent} disabled={!preview} onPress={save} />
      <Text style={s.note}>
        The course is saved on this device only. Code exercises from an imported course run like the built-in ones (Rust code is
        sent to play.rust-lang.org).
      </Text>
    </ScrollView>
  );
}
