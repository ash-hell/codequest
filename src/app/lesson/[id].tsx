import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams, useNavigation, usePreventRemove } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CodeExercise } from '../../components/CodeExercise';
import { Figure } from '../../components/Figure';
import { BigButton, ChoiceExercise, CodeBlock, Icon, OrderExercise, ProgressBar, RichText } from '../../components/ui';
import { normalizeAnswer } from '../../lib/course-import';
import { useLesson } from '../../lib/course-store';
import { clearDraft, readDraft, saveDraft } from '../../lib/drafts';
import { currentStreak, DAILY_GOAL, doneToday, finishLesson, recordAnswer, solveExercise } from '../../lib/progress-logic';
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
  reviewLink: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', minHeight: 44 },
  review: { ...inset(p), gap: 10, padding: 16, borderRadius: 18 },
  reviewTitle: { fontSize: 17, fontWeight: '600', color: p.text },
  answer: { ...inset(p), minHeight: 52, borderRadius: 16, paddingHorizontal: 16, fontSize: 17, color: p.text, outlineWidth: 0, outlineColor: 'transparent' },
}));

// opened from a link (no history): go home instead of doing nothing
const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

function confirmQuit(onQuit: () => void) {
  const title = 'Quit this lesson?';
  const message = "Your progress in this lesson will be lost: you'll start it again from the beginning.";
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}
${message}`)) onQuit();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Keep learning', style: 'cancel' },
    { text: 'Quit', style: 'destructive', onPress: onQuit },
  ]);
}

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
  const [reviewOpen, setReviewOpen] = useState(false);
  const [code, setCode] = useState<Record<string, string>>({});
  const [restored, setRestored] = useState(false);
  const navigation = useNavigation();
  // leaving mid-lesson (close button, back gesture, Android back) asks for confirmation
  const inProgress = !!found && position > 0 && position < found.lesson.steps.length + extra.length;
  usePreventRemove(inProgress, ({ data }) => confirmQuit(() => { clearDraft(id); navigation.dispatch(data.action); }));

  // resume where the lesson stopped (the app was paused, closed or killed by the system)
  const steps = found?.lesson.steps;
  useEffect(() => {
    if (!steps) return;
    readDraft(id).then((d) => {
      const again = d?.extra.map((i) => steps[i]).filter(Boolean) ?? [];
      if (d && d.position > 0 && d.position < steps.length + again.length) {
        setExtra(again);
        setPosition(d.position);
        setMistakes(d.mistakes);
        setCode(d.code ?? {});
      }
      setRestored(true);
    });
  }, [id, steps]);
  useEffect(() => {
    if (restored && steps && inProgress) saveDraft(id, { position, extra: extra.map((x) => steps.indexOf(x)), mistakes, code });
  }, [restored, steps, inProgress, id, position, extra, mistakes, code]);

  if (!found) return <Text style={{ padding: 20, color: p.text }}>Lesson not found</Text>;
  if (!restored) return <SafeAreaView style={s.screen} />;
  const { course, lesson } = found;
  const queue = [...lesson.steps, ...extra];
  const color = p.accent;
  const finished = position >= queue.length;
  const xpEarned = 10 + (mistakes === 0 ? 5 : 0);
  const step = queue[position];
  // the reading card that explains this exercise: the closest one before it in the lesson
  const at = lesson.steps.indexOf(step);
  const explanation = step && step.type !== 'learn'
    ? lesson.steps.slice(0, at === -1 ? 0 : at).reverse().find((x) => x.type === 'learn')
    : undefined;
  const canGoBack = step?.type === 'learn' && position > 0 && queue[position - 1].type === 'learn';

  function check(ex: Exercise) {
    if (ex.type === 'code') return; // checked by CodeExercise
    const ok = ex.type === 'choice' ? selection === ex.answer
      : ex.type === 'input' ? ex.answers.some((a) => normalizeAnswer(a) === normalizeAnswer(typed))
      // compare text: two identical lines stay interchangeable
      : arranged.map((i) => ex.options[i]).join('\n') === ex.options.join('\n');
    buzz(ok);
    // a missed exercise that comes back is not counted twice
    if (lesson.steps.includes(ex) && !extra.includes(ex)) updateProgress((st) => recordAnswer(st, course.id, ok));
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
    setReviewOpen(false);
    setPosition(position + 1);
    if (position + 1 >= queue.length) {
      clearDraft(lesson.id);
      updateProgress((st, now) => finishLesson(st, course.id, lesson.id, xpEarned, now));
    }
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
        {canGoBack && (
          <Pressable onPress={() => setPosition(position - 1)} accessibilityRole="button" accessibilityLabel="Previous card" hitSlop={8} style={s.close}>
            <Icon name="arrow-undo" size={18} color={p.secondary} />
          </Pressable>
        )}
      </View>

      {/* edge-to-edge on Android and iOS alike: padding keeps the editor, its symbol keys and the hints above the keyboard */}
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1, gap: 16 }}>
      <ScrollView key={position} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" contentContainerStyle={{ gap: 18, paddingVertical: 8 }}>
        {explanation?.type === 'learn' && (
          <>
            <Pressable onPress={() => setReviewOpen(!reviewOpen)} accessibilityRole="button" style={s.reviewLink}>
              <Icon name={reviewOpen ? 'book' : 'book-outline'} size={18} color={color} />
              <Text style={{ color, fontSize: 15, fontWeight: '600' }}>{reviewOpen ? 'Hide the explanation' : 'Show the explanation'}</Text>
            </Pressable>
            {reviewOpen && (
              <View style={s.review}>
                <Text style={s.reviewTitle}>{explanation.title}</Text>
                <RichText text={explanation.text} />
                {explanation.code && <CodeBlock code={explanation.code} />}
              </View>
            )}
          </>
        )}
        {step.type === 'learn' ? (
          <>
            <Text style={[s.kicker, { color }]}>READ</Text>
            <Text style={s.prompt}>{step.title}</Text>
            {step.figure && <Figure id={step.figure} />}
            <RichText text={step.text} />
            {step.code && <CodeBlock code={step.code} />}
          </>
        ) : step.type === 'code' ? (
          <>
            <Text style={[s.kicker, { color }]}>CODE</Text>
            <CodeExercise
              step={step}
              color={color}
              initialCode={code[position]}
              onCodeChange={(c) => setCode((all) => ({ ...all, [position]: c }))}
              onSolved={(firstTry) => {
                if (!firstTry) setMistakes((m) => m + 1);
                updateProgress((st) => recordAnswer(solveExercise(st, firstTry), course.id, firstTry));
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
