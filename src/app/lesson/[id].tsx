import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CodeExercise } from '../../components/CodeExercise';
import { BigButton, ChoiceExercise, CodeBlock, Icon, OrderExercise, ProgressBar, RichText } from '../../components/ui';
import { normalizeAnswer } from '../../lib/course-import';
import { useLesson } from '../../lib/course-store';
import { currentStreak, DAILY_GOAL, doneToday, finishLesson } from '../../lib/progress-logic';
import { updateProgress, useProgress } from '../../lib/progress';
import { inset, raised, themed, usePalette } from '../../lib/theme';
import type { Exercise, Step } from '../../lib/types';

function buzz(ok: boolean) {
  // no haptics on the web: ignore the error
  Haptics.notificationAsync(ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error)
    .catch(() => {});
}

const useStyles = themed((p) => StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20, paddingBottom: 12, gap: 16, backgroundColor: p.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingTop: 8 },
  close: { ...raised(p, 3), width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  big: { fontSize: 28, fontWeight: '700', color: p.text },
  stat: { fontSize: 17, color: p.secondary },
  kicker: { fontSize: 13, fontWeight: '600', letterSpacing: 0.5 },
  prompt: { fontSize: 22, fontWeight: '700', color: p.text, lineHeight: 28 },
  feedback: { ...raised(p), gap: 10, padding: 18, borderRadius: 22 },
  feedbackTitle: { fontSize: 17, fontWeight: '600' },
  body: { fontSize: 15, color: p.text, lineHeight: 21 },
  hint: { fontSize: 13, color: p.secondary },
  answer: { ...inset(p), minHeight: 52, borderRadius: 16, paddingHorizontal: 16, fontSize: 17, color: p.text, outlineWidth: 0, outlineColor: 'transparent' },
}));

// opened from a link (no history): go home instead of doing nothing
const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const found = useLesson(id);
  const pr = useProgress();
  const p = usePalette();
  const s = useStyles();
  // missed exercises come back after the lesson's steps
  const [extra, setExtra] = useState<Step[]>([]);
  const [position, setPosition] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [result, setResult] = useState<boolean | null>(null); // null until checked
  const [selection, setSelection] = useState<number | null>(null);
  const [arranged, setArranged] = useState<number[]>([]);
  const [typed, setTyped] = useState('');
  const [now] = useState(Date.now); // read once per mount: render stays pure

  if (!found) return <Text style={{ padding: 20, color: p.text }}>Lesson not found</Text>;
  const { course, lesson } = found;
  const queue = [...lesson.steps, ...extra];
  const color = p.accent;
  const finished = position >= queue.length;
  const xpEarned = 10 + (mistakes === 0 ? 5 : 0);
  const step = queue[position];

  function check(ex: Exercise) {
    if (ex.type === 'code') return; // checked by CodeExercise
    const ok = ex.type === 'choice' ? selection === ex.answer
      : ex.type === 'input' ? ex.answers.some((a) => normalizeAnswer(a) === normalizeAnswer(typed))
      // compare text: two identical lines stay interchangeable
      : arranged.map((i) => ex.options[i]).join('\n') === ex.options.join('\n');
    buzz(ok);
    if (!ok) {
      setMistakes((m) => m + 1);
      setExtra((q) => [...q, ex]); // a missed exercise comes back at the end
    }
    setResult(ok);
  }

  function next() {
    setSelection(null);
    setArranged([]);
    setTyped('');
    setResult(null);
    setPosition(position + 1);
    if (position + 1 >= queue.length) updateProgress((st, now) => finishLesson(st, course.id, lesson.id, xpEarned, now));
  }

  if (finished) {
    return (
      <SafeAreaView style={s.screen}>
        <View style={s.center}>
          <Icon name="trophy" size={72} color="#FFB800" />
          <Text style={s.big}>Lesson complete</Text>
          <Text style={[s.stat, { color, fontWeight: '600' }]}>+{xpEarned} XP{mistakes === 0 ? ' · flawless' : ''}</Text>
          <Text style={s.stat}>{currentStreak(pr, now)}-day streak</Text>
          {doneToday(pr, now) >= DAILY_GOAL && <Text style={s.stat}>Daily goal reached</Text>}
        </View>
        <BigButton title="Continue" color={color} onPress={close} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.screen}>
      <View style={s.header}>
        <Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Close lesson" hitSlop={8} style={s.close}>
          <Icon name="close" size={20} color={p.secondary} />
        </Pressable>
        <View style={{ flex: 1 }}><ProgressBar value={position / queue.length} color={color} /></View>
      </View>

      <ScrollView key={position} keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 18, paddingVertical: 8 }}>
        {step.type === 'learn' ? (
          <>
            <Text style={[s.kicker, { color }]}>READ</Text>
            <Text style={s.prompt}>{step.title}</Text>
            <RichText text={step.text} />
            {step.code && <CodeBlock code={step.code} />}
          </>
        ) : step.type === 'code' ? (
          <>
            <Text style={[s.kicker, { color }]}>CODE</Text>
            <CodeExercise
              step={step}
              color={color}
              onSolved={(firstTry) => {
                if (!firstTry) setMistakes((m) => m + 1);
                buzz(true);
                setResult(true);
              }}
            />
          </>
        ) : (
          <>
            <Text style={[s.kicker, { color }]}>PRACTICE</Text>
            <Text style={s.prompt}>{step.prompt}</Text>
            {step.code && <CodeBlock code={step.code} />}
            {step.type === 'choice' ? (
              <ChoiceExercise options={step.options} selection={selection} onSelect={setSelection} locked={result !== null} />
            ) : step.type === 'input' ? (
              <TextInput
                style={s.answer}
                value={typed}
                onChangeText={setTyped}
                editable={result === null}
                placeholder="Your answer"
                placeholderTextColor={p.tertiary}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={() => { if (typed.trim() && result === null) check(step); }}
                keyboardAppearance={p.dark ? 'dark' : 'light'}
                accessibilityLabel="Your answer"
              />
            ) : (
              <OrderExercise lines={step.options} arranged={arranged} onChange={setArranged} locked={result !== null} />
            )}
          </>
        )}
      </ScrollView>

      {step.type === 'learn' ? (
        <BigButton title="Got it" color={color} onPress={next} />
      ) : step.type === 'code' && result === null ? null : result === null ? (
        <BigButton
          title="Check"
          color={color}
          onPress={() => check(step)}
          disabled={step.type === 'choice' ? selection === null
            : step.type === 'input' ? !typed.trim()
            : step.type === 'order' && arranged.length !== step.options.length}
        />
      ) : (
        <View style={s.feedback}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon name={result ? 'checkmark-circle' : 'close-circle'} size={22} color={result ? p.success : p.danger} />
            <Text style={[s.feedbackTitle, { color: result ? p.success : p.danger }]}>{result ? 'Correct' : 'Not quite'}</Text>
          </View>
          {!result && step.type === 'choice' && <Text style={[s.body, { fontWeight: '600' }]}>Answer: {step.options[step.answer]}</Text>}
          {!result && step.type === 'input' && <Text style={[s.body, { fontWeight: '600' }]}>Answer: {step.answers[0]}</Text>}
          <Text style={s.body}>{step.explanation}</Text>
          {!result && <Text style={s.hint}>This exercise will come back at the end of the lesson.</Text>}
          <BigButton title="Continue" color={color} onPress={next} />
        </View>
      )}
    </SafeAreaView>
  );
}
