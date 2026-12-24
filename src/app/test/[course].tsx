// Grammar practice test of a language course (JLPT-style for Japanese): 20 questions drawn at random from the level, different on every run.
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BigButton, ChoiceExercise, Icon, ProgressBar } from '../../components/ui';
import { makeTest } from '../../courses/grammar';
import { useCourses } from '../../lib/course-store';
import { updateProgress } from '../../lib/progress';
import { inset, raised, themed, usePalette } from '../../lib/theme';
import type { Exercise } from '../../lib/types';

const COUNT = 20;
const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

const useStyles = themed((p) => StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20, paddingBottom: 12, gap: 16, backgroundColor: p.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingTop: 8 },
  close: { ...raised(p, 3), width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  kicker: { fontSize: 13, fontWeight: '600', letterSpacing: 0.5, color: p.accent },
  prompt: { fontSize: 22, fontWeight: '700', color: p.text, lineHeight: 32 },
  feedback: { ...raised(p), gap: 10, padding: 18, borderRadius: 22 },
  body: { fontSize: 15, color: p.text, lineHeight: 21 },
  big: { fontSize: 34, fontWeight: '700', color: p.text, textAlign: 'center' },
  caption: { fontSize: 15, color: p.secondary, textAlign: 'center' },
  missed: { ...inset(p), gap: 6, padding: 14, borderRadius: 16 },
}));

export default function JlptTest() {
  const { course: courseId, level } = useLocalSearchParams<{ course: string; level: string }>();
  const p = usePalette();
  const s = useStyles();
  const course = useCourses().find((c) => c.id === courseId);
  const points = course?.tests?.levels.find((l) => l.level === level)?.points;
  const valid = !!points?.length;
  const name = `${course?.language ?? course?.title} ${level}`;
  const key = `${courseId}/${level}`;
  const [questions, setQuestions] = useState<Exercise[]>(() => (points ? makeTest(points, COUNT) : []));
  const [position, setPosition] = useState(0);
  const [selection, setSelection] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [missed, setMissed] = useState<Exercise[]>([]);
  if (!valid) return <Text style={{ padding: 20, color: p.text }}>Unknown test</Text>;

  const q = questions[position];
  const finished = position >= questions.length;
  const score = questions.length - missed.length;

  function check() {
    if (q.type !== 'choice' || selection === null) return;
    if (selection !== q.answer) setMissed((m) => [...m, q]);
    setChecked(true);
  }
  function next() {
    setSelection(null);
    setChecked(false);
    if (position + 1 >= questions.length) {
      const pct = Math.round((score / questions.length) * 100);
      updateProgress((st) => ({ ...st, jlpt: { ...st.jlpt, [key]: Math.max(st.jlpt[key] ?? 0, pct) } }));
    }
    setPosition(position + 1);
  }
  function again() {
    setQuestions(makeTest(points!, COUNT));
    setMissed([]);
    setPosition(0);
  }

  if (finished) {
    return (
      <SafeAreaView style={s.screen}>
        <ScrollView contentContainerStyle={{ gap: 16, paddingVertical: 20 }}>
          <Icon name={score / questions.length >= 0.6 ? 'ribbon' : 'refresh-circle'} size={64} color={score / questions.length >= 0.6 ? '#FFB800' : p.secondary} style={{ alignSelf: 'center' }} />
          <Text style={s.big}>{score} / {questions.length}</Text>
          <Text style={s.caption}>{name} grammar · {score / questions.length >= 0.6 ? 'pass level (60%)' : 'below the 60% pass mark'}</Text>
          {missed.map((m, i) => m.type === 'choice' && (
            <View key={i} style={s.missed}>
              <Text style={[s.body, { fontWeight: '600' }]}>{m.prompt}</Text>
              <Text style={[s.body, { color: p.success }]}>{m.options[m.answer]}</Text>
              <Text style={[s.body, { color: p.secondary }]}>{m.explanation}</Text>
            </View>
          ))}
        </ScrollView>
        <BigButton title="New test (new questions)" color={p.accent} onPress={again} />
        <BigButton title="Done" color={p.accent} variant="plain" onPress={close} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.screen}>
      <View style={s.header}>
        <Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Close test" hitSlop={8} style={s.close}>
          <Icon name="close" size={20} color={p.secondary} />
        </Pressable>
        <View style={{ flex: 1 }}><ProgressBar value={position / questions.length} color={p.accent} /></View>
        <Text style={{ color: p.secondary, fontVariant: ['tabular-nums'] }}>{position + 1}/{questions.length}</Text>
      </View>
      <ScrollView key={position} contentContainerStyle={{ gap: 18, paddingVertical: 8 }}>
        <Text style={s.kicker}>{name.toUpperCase()} · GRAMMAR</Text>
        {q.type === 'choice' && (
          <>
            <Text style={s.prompt}>{q.prompt}</Text>
            <ChoiceExercise options={q.options} selection={selection} onSelect={setSelection} locked={checked} />
          </>
        )}
      </ScrollView>
      {!checked ? (
        <BigButton title="Check" color={p.accent} onPress={check} disabled={selection === null} />
      ) : q.type === 'choice' && (
        <View style={s.feedback}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon name={selection === q.answer ? 'checkmark-circle' : 'close-circle'} size={22} color={selection === q.answer ? p.success : p.danger} />
            <Text style={{ fontSize: 17, fontWeight: '600', color: selection === q.answer ? p.success : p.danger }}>
              {selection === q.answer ? 'Correct' : `Answer: ${q.options[q.answer]}`}
            </Text>
          </View>
          <Text style={s.body}>{q.explanation}</Text>
          <BigButton title={position + 1 < questions.length ? 'Next' : 'See my score'} color={p.accent} onPress={next} />
        </View>
      )}
    </SafeAreaView>
  );
}
