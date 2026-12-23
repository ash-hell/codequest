import Ionicons from '@expo/vector-icons/Ionicons';
import { useState, type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { currentStreak, type SortPref } from '../lib/progress-logic';
import { useProgress } from '../lib/progress';
import { inset, raised, themed, updateSettings, usePalette, useSettings } from '../lib/theme';

export const mono = Platform.select({ ios: 'Menlo', default: 'monospace' });
export { Ionicons as Icon };
export type IconName = React.ComponentProps<typeof Ionicons>['name'];
/** Icon names come from imported courses too: unknown names fall back to a book. */
export const safeIcon = (name: string) => (name in Ionicons.glyphMap ? name : 'book-outline') as IconName;

function shuffled(n: number) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const useStyles = themed((p) => StyleSheet.create({
  stats: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  statItem: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  stat: { fontWeight: '600', fontSize: 15, color: p.text },
  body: { fontSize: 17, lineHeight: 25, color: p.text },
  inlineCode: { fontFamily: mono, fontSize: 15, backgroundColor: p.inlineBg, color: p.inlineText },
  card: { ...raised(p), borderRadius: 22, padding: 18 },
  big: { minHeight: 52, borderRadius: 16, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
  bigText: { fontWeight: '600', fontSize: 17 },
  code: { backgroundColor: p.codeBg, borderRadius: 14, flexGrow: 0 },
  codeText: { color: p.codeText, fontFamily: mono, fontSize: 14, lineHeight: 20 },
  option: { ...raised(p, 5), borderRadius: 16, padding: 16, minHeight: 52, justifyContent: 'center' },
  optionSelected: { ...inset(p), borderRadius: 16, padding: 16, minHeight: 52, justifyContent: 'center' },
  optionText: { fontSize: 17, color: p.text },
  dropZone: { ...inset(p), minHeight: 120, gap: 8, padding: 10, borderRadius: 16 },
  hint: { color: p.secondary, fontSize: 13 },
  chip: { ...raised(p, 3), borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10 },
  chipText: { fontFamily: mono, fontSize: 14, color: p.text },
  track: { ...inset(p, 2), height: 8, borderRadius: 4, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
}));

export function StatsBar() {
  const p = useProgress();
  const s = useStyles();
  const [now] = useState(Date.now); // read once per mount: render stays pure
  const streak = currentStreak(p, now);
  return (
    <View style={s.stats}>
      <View style={s.statItem} accessible accessibilityLabel={`${streak}-day streak`}>
        <Ionicons name="flame" size={17} color="#FF9500" />
        <Text style={s.stat}>{streak}</Text>
      </View>
      <View style={s.statItem} accessible accessibilityLabel={`${p.xp} experience points`}>
        <Ionicons name="star" size={16} color="#FFB800" />
        <Text style={s.stat}>{p.xp}</Text>
      </View>
    </View>
  );
}

/** Carte en relief (neumorphisme). */
export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[useStyles().card, style]}>{children}</View>;
}

export function ProgressBar({ value, color }: { value: number; color: string }) {
  const s = useStyles();
  return (
    <View style={s.track} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}>
      <View style={[s.fill, { width: `${Math.min(1, value) * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

/** Texte de fiche : paragraphes séparés par une ligne vide, lignes « - » en liste, `code` et **gras** en ligne. */
export function RichText({ text }: { text: string }) {
  const s = useStyles();
  const inline = (str: string) =>
    str.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('`') ? <Text key={i} style={s.inlineCode}>{part.slice(1, -1)}</Text>
      : part.startsWith('**') ? <Text key={i} style={{ fontWeight: '600' }}>{part.slice(2, -2)}</Text>
      : part);
  // ```fenced``` blocks are shown as code; odd indexes of the split are the block contents
  const parts = text.split(/```[a-z]*\n([\s\S]*?)\n?```/);
  if (parts.length > 1) {
    return (
      <View style={{ gap: 12 }}>
        {parts.map((part, i) => (i % 2 ? <CodeBlock key={i} code={part} /> : part.trim() ? <RichText key={i} text={part.trim()} /> : null))}
      </View>
    );
  }
  return (
    <View style={{ gap: 12 }}>
      {text.split(/\n\s*\n/).map((para, i) => (
        <View key={i} style={{ gap: 4 }}>
          {para.split('\n').map((line, j) =>
            line.startsWith('- ')
              ? <Text key={j} style={s.body}>{'•  '}{inline(line.slice(2))}</Text>
              : <Text key={j} style={s.body}>{inline(line)}</Text>)}
        </View>
      ))}
    </View>
  );
}

/** Bouton principal : plein (couleur) ou en relief (texte coloré). */
export function BigButton({ title, color, onPress, disabled, variant = 'filled' }: {
  title: string; color: string; onPress: () => void; disabled?: boolean; variant?: 'filled' | 'plain';
}) {
  const p = usePalette();
  const s = useStyles();
  const filled = variant === 'filled' && !disabled;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        s.big,
        filled
          ? { backgroundColor: color, boxShadow: `0px 4px 12px ${p.shadowDark}` }
          : pressed ? inset(p) : raised(p, 5),
        { opacity: pressed && filled ? 0.85 : 1 },
      ]}
    >
      <Text style={[s.bigText, { color: filled ? 'white' : disabled ? p.tertiary : color }]}>{title}</Text>
    </Pressable>
  );
}

export function CodeBlock({ code }: { code: string }) {
  const s = useStyles();
  return (
    <ScrollView horizontal style={s.code} contentContainerStyle={{ padding: 14 }}>
      <Text style={s.codeText} selectable>{code}</Text>
    </ScrollView>
  );
}

export function ChoiceExercise({ options, selection, onSelect, locked }: {
  options: string[]; selection: number | null; onSelect: (i: number) => void; locked: boolean;
}) {
  const s = useStyles();
  const p = usePalette();
  const [order] = useState(() => shuffled(options.length));
  return (
    <View style={{ gap: 14 }}>
      {order.map((i) => (
        <Pressable
          key={i}
          disabled={locked}
          onPress={() => onSelect(i)}
          accessibilityRole="button"
          accessibilityState={{ selected: selection === i, disabled: locked }}
          style={selection === i ? s.optionSelected : s.option}
        >
          <Text style={[s.optionText, selection === i && { color: p.accent, fontWeight: '600' }]}>{options[i]}</Text>
        </Pressable>
      ))}
    </View>
  );
}

/** On touche les lignes pour les placer ; on touche une ligne placée pour la retirer. */
export function OrderExercise({ lines, arranged, onChange, locked }: {
  lines: string[]; arranged: number[]; onChange: (a: number[]) => void; locked: boolean;
}) {
  const s = useStyles();
  const [order] = useState(() => shuffled(lines.length));
  const chip = (i: number, onPress: () => void) => (
    <Pressable key={i} disabled={locked} onPress={onPress} accessibilityRole="button" style={s.chip}>
      <Text style={s.chipText}>{lines[i]}</Text>
    </Pressable>
  );
  return (
    <View style={{ gap: 14 }}>
      <View style={s.dropZone}>
        {arranged.map((i) => chip(i, () => onChange(arranged.filter((x) => x !== i))))}
      </View>
      <Text style={s.hint}>Tap the lines in the right order</Text>
      <View style={{ gap: 10 }}>
        {order.filter((i) => !arranged.includes(i)).map((i) => chip(i, () => onChange([...arranged, i])))}
      </View>
    </View>
  );
}

const SORTS: { value: SortPref; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'A–Z' },
  { value: 'progress', label: 'Most done' },
  { value: 'least', label: 'Least done' },
];

/** Sort order of the course lists (Home and Stats share it). */
export function SortBar() {
  const p = usePalette();
  const s = useStyles();
  const { sort } = useSettings();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, padding: 6 }} accessibilityRole="radiogroup" accessibilityLabel="Sort courses">
      {SORTS.map((o) => {
        const on = o.value === sort;
        return (
          <Pressable key={o.value} onPress={() => updateSettings({ sort: o.value })} accessibilityRole="radio" accessibilityState={{ checked: on }}
            style={[on ? inset(p, 3) : raised(p, 3), { borderRadius: 14, paddingHorizontal: 14, minHeight: 36, justifyContent: 'center' }]}>
            <Text style={[s.hint, { fontSize: 15 }, on && { color: p.accent, fontWeight: '600' }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
