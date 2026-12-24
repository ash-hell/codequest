// Kanji review options (like Anki's deck options). Shown in Settings and, during a review, behind the gear button.
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Icon } from './ui';
import { inset, raised, themed, updateKanji, usePalette, useSettings, type KanjiPrefs } from '../lib/theme';

const useStyles = themed((p) => StyleSheet.create({
  label: { fontSize: 15, fontWeight: '600', color: p.text },
  note: { fontSize: 13, color: p.secondary, lineHeight: 18 },
  segment: { ...inset(p, 3), flexDirection: 'row', borderRadius: 14, padding: 4, gap: 4 },
  option: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 10, paddingHorizontal: 4 },
  optionOn: { ...raised(p, 2) },
  optionText: { fontSize: 15, color: p.secondary, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 },
  step: { ...raised(p, 3), width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  value: { minWidth: 48, textAlign: 'center', fontSize: 17, fontWeight: '600', color: p.text, fontVariant: ['tabular-nums'] },
}));

export function Segment<T extends string | number>({ label, value, options, onChange }: {
  label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void;
}) {
  const p = usePalette();
  const s = useStyles();
  return (
    <View style={{ gap: 8 }}>
      {!!label && <Text style={s.label}>{label}</Text>}
      <View style={s.segment} accessibilityRole="radiogroup" accessibilityLabel={label || undefined}>
        {options.map((o) => {
          const on = o.value === value;
          return (
            <Pressable key={String(o.value)} onPress={() => onChange(o.value)} accessibilityRole="radio"
              accessibilityState={{ checked: on }} style={[s.option, on && s.optionOn]}>
              <Text style={[s.optionText, on && { color: p.text, fontWeight: '600' }]}>{o.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Stepper({ label, value, step, min, max, onChange }: {
  label: string; value: number; step: number; min: number; max: number; onChange: (v: number) => void;
}) {
  const p = usePalette();
  const s = useStyles();
  const set = (v: number) => onChange(Math.min(max, Math.max(min, v)));
  return (
    <View style={s.row}>
      <Text style={[s.label, { flex: 1 }]}>{label}</Text>
      <Pressable onPress={() => set(value - step)} accessibilityRole="button" accessibilityLabel={`Fewer ${label.toLowerCase()}`} style={s.step}>
        <Icon name="remove" size={20} color={p.accent} />
      </Pressable>
      <Text style={s.value} accessibilityLabel={`${label}: ${value}`}>{value}</Text>
      <Pressable onPress={() => set(value + step)} accessibilityRole="button" accessibilityLabel={`More ${label.toLowerCase()}`} style={s.step}>
        <Icon name="add" size={20} color={p.accent} />
      </Pressable>
    </View>
  );
}

export function KanjiOptions() {
  const p = usePalette();
  const s = useStyles();
  const k: KanjiPrefs = useSettings().kanji;
  return (
    <View style={{ gap: 18 }}>
      <Segment label="Furigana before answering" value={k.furigana} onChange={(furigana) => updateKanji({ furigana })}
        options={[{ value: 'never', label: 'Never' }, { value: 'immature', label: 'Unknown words' }, { value: 'always', label: 'Always' }]} />
      <Text style={[s.note, { marginTop: -10 }]}>Never on the word to guess. “Unknown words” hides the readings of kanji found in your mature cards (21 days of stability or more).</Text>
      <Segment label="Japanese font" value={k.font} onChange={(font) => updateKanji({ font })}
        options={[{ value: 'deck', label: 'Deck default' }, { value: 'neutral', label: 'Neutral' }]} />
      <View style={s.row}>
        <Text style={[s.label, { flex: 1 }]}>Play audio automatically</Text>
        <Switch value={k.autoplay} onValueChange={(autoplay) => updateKanji({ autoplay })}
          trackColor={{ true: p.accent }} accessibilityLabel="Play audio automatically" />
      </View>
      <View style={s.row}>
        <Text style={[s.label, { flex: 1 }, !k.autoplay && { opacity: 0.4 }]}>Also on the question side</Text>
        <Switch value={k.autoplay && k.autoplayFront} disabled={!k.autoplay} onValueChange={(autoplayFront) => updateKanji({ autoplayFront })}
          trackColor={{ true: p.accent }} accessibilityLabel="Also play audio on the question side" />
      </View>
      <Text style={[s.note, { marginTop: -10 }]}>Audio plays when the answer is revealed, and also when the card shows if the second switch is on. The speaker button above the card plays it again.</Text>
      <Stepper label="New cards per day" value={k.newPerDay} step={5} min={0} max={500} onChange={(newPerDay) => updateKanji({ newPerDay })} />
      <Stepper label="Maximum reviews per day" value={k.reviewsPerDay} step={25} min={0} max={9999} onChange={(reviewsPerDay) => updateKanji({ reviewsPerDay })} />
      <Segment label="Desired retention" value={k.retention} onChange={(retention) => updateKanji({ retention })}
        options={[0.8, 0.85, 0.9, 0.95].map((r) => ({ value: r, label: `${Math.round(r * 100)}%` }))} />
      <Text style={[s.note, { marginTop: -10 }]}>Higher retention means more reviews; Anki’s default is 90%.</Text>
    </View>
  );
}
