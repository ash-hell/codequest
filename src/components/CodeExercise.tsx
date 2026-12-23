// Coding exercise, Codecademy style: instructions, editor with completion and a symbol bar, Run, output and tests;
// a hint after one failed run, the solution after two. The code runs in an isolated page (lib/runner.ts).
import { useEffect, useRef, useState } from 'react';
import { Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { applySuggestion, commonMistake, suggest } from '../lib/completion';
import { explainFailure, type OutputLine } from '../lib/explain';
import { sandboxHtml, TIMEOUT_MS } from '../lib/runner';
import { inset, raised, themed, usePalette } from '../lib/theme';
import type { CodeStep } from '../lib/types';
import { HtmlView } from './HtmlView';
import { BigButton, Icon, mono, RichText } from './ui';

const LANG = { js: 'JavaScript', jsx: 'React (JSX)', three: 'Three.js', python: 'Python', rust: 'Rust', hlsl: 'HLSL', cpp: 'C++' };
const TAB = '⇥';
const JS_KEYS = [TAB, '`', '${', '{', '}', '(', ')', '[', ']', ';', '=', '=>', '"', "'", '<', '>', '.', ',', ':', '!', '&&', '||', '+', '-', '*', '/', '%'];
// symbols that are hard to reach on a phone keyboard, per language
const KEYS: Record<CodeStep['lang'], string[]> = {
  js: JS_KEYS, jsx: JS_KEYS, three: JS_KEYS,
  python: [TAB, '(', ')', '[', ']', '{', '}', ':', '=', '==', '"', "'", '.', ',', '<', '>', '#', '_', '+', '-', '*', '/', '%'],
  hlsl: [TAB, '{', '}', '(', ')', ';', '.', ',', '=', '*', '+', '-', '/', '<', '>', ':', '?', '[', ']', '_'],
  rust: [TAB, '{', '}', '(', ')', ';', '&', '::', '->', '<', '>', '[', ']', '=', '"', '.', ',', ':', '!', '|', '_', '?', '*', '+', '-'],
  cpp: [TAB, '{', '}', '(', ')', ';', '::', '->', '&', '*', '<', '>', '[', ']', '=', '"', '.', ',', ':', '!', '#', '_', '+', '-', '/'],
};

type Status = 'idle' | 'running' | 'failed' | 'timeout' | 'passed';

const useStyles = themed((p) => StyleSheet.create({
  toolbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  lang: { fontSize: 13, fontWeight: '600', color: p.secondary },
  reset: { fontSize: 15, color: p.accent, paddingVertical: 6 },
  editor: {
    // capped: a long program scrolls inside, so the keys and hints below stay reachable with the keyboard open
    minHeight: 200, maxHeight: 300, padding: 14, borderRadius: 16, backgroundColor: p.codeBg, color: p.codeText,
    fontFamily: mono, fontSize: 15, lineHeight: 21, textAlignVertical: 'top', outlineWidth: 0, outlineColor: 'transparent',
  },
  keys: { gap: 8, paddingVertical: 6, paddingHorizontal: 2 },
  key: { ...raised(p, 3), minWidth: 44, height: 40, borderRadius: 10, paddingHorizontal: 10, alignItems: 'center', justifyContent: 'center' },
  keyText: { fontFamily: mono, fontSize: 16, color: p.text },
  suggestion: {
    ...raised(p, 3), minHeight: 44, maxWidth: 220, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6,
    justifyContent: 'center', borderWidth: 1.5, borderColor: 'transparent',
  },
  suggestionLabel: { fontFamily: mono, fontSize: 15, fontWeight: '600', color: p.text },
  suggestionDetail: { fontFamily: mono, fontSize: 11, color: p.secondary },
  output: { height: 200, borderRadius: 16, overflow: 'hidden', backgroundColor: p.codeBg },
  warn: { color: p.danger, fontSize: 15 },
  help: { ...inset(p), gap: 6, padding: 14, borderRadius: 16 },
  helpText: { fontSize: 15, color: p.text, lineHeight: 21 },
  link: { fontSize: 15, fontWeight: '600', paddingVertical: 6 },
}));

export function CodeExercise({ step, color, onSolved, initialCode, onCodeChange }: {
  step: CodeStep; color: string; onSolved: (firstTry: boolean) => void;
  /** Code saved from an earlier session (the lesson was paused); the starter otherwise. */
  initialCode?: string;
  onCodeChange?: (code: string) => void;
}) {
  const p = usePalette();
  const s = useStyles();
  const [code, setCodeState] = useState(initialCode ?? step.starter);
  const setCode = (c: string) => { setCodeState(c); onCodeChange?.(c); };
  const [sel, setSel] = useState({ start: code.length, end: code.length });
  // cursor imposed after an insertion; left to the native input otherwise (a controlled cursor jumps while typing on iOS)
  const [forced, setForced] = useState<typeof sel | undefined>(undefined);
  const [run, setRun] = useState<{ id: number; html: string } | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [fails, setFails] = useState(0);
  const [hint, setHint] = useState(false);
  const [why, setWhy] = useState<string | null>(null); // plain explanation of the last failed run
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const [keyboard, setKeyboard] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboard(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboard(false));
    return () => { show.remove(); hide.remove(); };
  }, []);

  function edit(next: string, cursor: number) {
    setCode(next);
    setSel({ start: cursor, end: cursor });
    setForced({ start: cursor, end: cursor });
  }

  function insert(key: string) {
    const text = key === TAB ? (step.lang === 'python' || step.lang === 'rust' || step.lang === 'hlsl' || step.lang === 'cpp' ? '    ' : '  ') : key;
    edit(code.slice(0, sel.start) + text + code.slice(sel.end), sel.start + text.length);
  }

  const replace = (text: string) => edit(text, text.length);

  function start() {
    clearTimeout(timer.current);
    setRun({ id: Date.now(), html: sandboxHtml(step, code) });
    setStatus('running');
    setWhy(null);
    // an infinite loop never answers: removing the page stops it
    timer.current = setTimeout(() => { setRun(null); setStatus('timeout'); setFails((f) => f + 1); }, TIMEOUT_MS[step.lang]);
  }

  function onMessage(data: string) {
    if (status !== 'running') return;
    clearTimeout(timer.current);
    let ok = false;
    let lines: OutputLine[] = [];
    try {
      const msg = JSON.parse(data);
      ok = msg.ok === true;
      lines = Array.isArray(msg.lines) ? msg.lines : [];
    } catch { /* unexpected message: failure */ }
    if (!ok) setWhy(commonMistake(step.lang, code) ?? explainFailure(step.lang, lines));
    if (ok) {
      setStatus('passed');
      onSolved(fails === 0);
    } else {
      setStatus('failed');
      setFails((f) => f + 1);
    }
  }

  const passed = status === 'passed';
  const completion = !passed && sel.start === sel.end ? suggest(step.lang, code, sel.start) : null;
  return (
    <View style={{ gap: 14 }}>
      <RichText text={step.prompt} />
      <View style={s.toolbar}>
        <Text style={s.lang}>{LANG[step.lang]}</Text>
        <View style={{ flexDirection: 'row', gap: 18, alignItems: 'center' }}>
          {!passed && code !== step.starter && (
            <Pressable onPress={() => replace(step.starter)} accessibilityRole="button" hitSlop={8}>
              <Text style={s.reset}>Reset</Text>
            </Pressable>
          )}
          {keyboard && (
            <Pressable onPress={Keyboard.dismiss} accessibilityRole="button" accessibilityLabel="Hide the keyboard" hitSlop={8}>
              <Icon name="chevron-down-circle-outline" size={24} color={p.accent} />
            </Pressable>
          )}
        </View>
      </View>
      <TextInput
        style={s.editor}
        value={code}
        onChangeText={setCode}
        selection={forced}
        onSelectionChange={(e) => { setSel(e.nativeEvent.selection); setForced(undefined); }}
        editable={!passed}
        multiline
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        smartInsertDelete={false}
        keyboardType="ascii-capable"
        keyboardAppearance={p.dark ? 'dark' : 'light'}
        accessibilityLabel="Code editor"
      />
      {completion && completion.items.length > 0 && (
        <ScrollView horizontal keyboardShouldPersistTaps="always" showsHorizontalScrollIndicator={false} contentContainerStyle={s.keys}>
          {completion.items.map((item, i) => (
            <Pressable
              key={item.label}
              onPress={() => {
                const r = applySuggestion(code, completion.from, sel.start, item);
                edit(r.code, r.cursor);
              }}
              accessibilityRole="button"
              accessibilityLabel={`Complete with ${item.label}`}
              style={({ pressed }) => [s.suggestion, i === 0 && { borderColor: p.accent }, pressed && inset(p, 2)]}
            >
              <Text style={[s.suggestionLabel, i === 0 && { color: p.accent }]}>{item.label}</Text>
              {item.detail && item.detail !== item.label && (
                <Text style={s.suggestionDetail} numberOfLines={1}>{item.detail}</Text>
              )}
            </Pressable>
          ))}
        </ScrollView>
      )}
      {!passed && (
        <ScrollView horizontal keyboardShouldPersistTaps="always" showsHorizontalScrollIndicator={false} contentContainerStyle={s.keys}>
          {KEYS[step.lang].map((k) => (
            <Pressable
              key={k}
              onPress={() => insert(k)}
              accessibilityRole="button"
              accessibilityLabel={k === TAB ? 'Indent' : `Insert ${k}`}
              style={({ pressed }) => [s.key, pressed && inset(p, 2)]}
            >
              <Text style={s.keyText}>{k}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
      {!passed && (
        <BigButton title={status === 'running' ? 'Running…' : 'Run'} color={color} onPress={start} disabled={status === 'running'} />
      )}
      {status === 'timeout' && <Text style={s.warn}>No answer in time: an infinite loop, or a slow connection?</Text>}
      {run && (
        <View style={s.output}>
          <HtmlView key={run.id} html={run.html} onMessage={onMessage} isolated />
        </View>
      )}
      {!passed && why && (
        <View style={[s.help, { flexDirection: 'row', gap: 8 }]}>
          <Icon name="alert-circle-outline" size={20} color={p.danger} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[s.helpText, { fontWeight: '600' }]}>What went wrong</Text>
            <Text style={s.helpText}>{why}</Text>
          </View>
        </View>
      )}
      {!passed && fails >= 1 && (
        <View style={s.help}>
          {hint ? (
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Icon name="bulb-outline" size={20} color="#FFB800" />
              <Text style={[s.helpText, { flex: 1 }]}>{step.hint}</Text>
            </View>
          ) : (
            <Pressable onPress={() => setHint(true)} accessibilityRole="button">
              <Text style={[s.link, { color: p.accent }]}>Show a hint</Text>
            </Pressable>
          )}
          {fails >= 2 && (
            <Pressable onPress={() => replace(step.solution)} accessibilityRole="button">
              <Text style={[s.link, { color: p.accent }]}>Put the solution in the editor</Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}
