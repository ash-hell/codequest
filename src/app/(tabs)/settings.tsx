// Settings: appearance (system / light / dark) and accent color.
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { KanjiOptions } from '../../components/KanjiOptions';
import { Card, Icon } from '../../components/ui';
import { ACCENTS, inset, raised, themed, updateSettings, usePalette, useSettings, type AccentName, type ThemePref } from '../../lib/theme';

const THEMES: { value: ThemePref; label: string; icon: 'phone-portrait-outline' | 'sunny-outline' | 'moon-outline' }[] = [
  { value: 'system', label: 'System', icon: 'phone-portrait-outline' },
  { value: 'light', label: 'Light', icon: 'sunny-outline' },
  { value: 'dark', label: 'Dark', icon: 'moon-outline' },
];

const useStyles = themed((p) => StyleSheet.create({
  section: { fontSize: 13, fontWeight: '600', color: p.secondary, textTransform: 'uppercase', marginLeft: 4, marginTop: 8 },
  segment: { ...inset(p), flexDirection: 'row', borderRadius: 16, padding: 6, gap: 6 },
  option: { flex: 1, minHeight: 64, alignItems: 'center', justifyContent: 'center', gap: 4, borderRadius: 12 },
  optionOn: { ...raised(p, 3) },
  label: { fontSize: 15, color: p.secondary },
  note: { fontSize: 13, color: p.secondary, marginLeft: 4, lineHeight: 18 },
  swatches: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'center' },
  swatchWrap: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  swatch: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  preview: { borderRadius: 14, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
}));

export default function Settings() {
  const p = usePalette();
  const s = useStyles();
  const { theme, accent } = useSettings();
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 12 }}>
      <Text style={s.section}>Appearance</Text>
      <View style={s.segment} accessibilityRole="radiogroup">
        {THEMES.map((c) => {
          const on = theme === c.value;
          return (
            <Pressable
              key={c.value}
              onPress={() => updateSettings({ theme: c.value })}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              style={[s.option, on && s.optionOn]}
            >
              <Icon name={c.icon} size={22} color={on ? p.accent : p.secondary} />
              <Text style={[s.label, on && { color: p.text, fontWeight: '600' }]}>{c.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={s.note}>System follows your device&apos;s light or dark mode.</Text>

      <Text style={s.section}>Accent color</Text>
      <Card style={{ gap: 18 }}>
        <View style={s.swatches} accessibilityRole="radiogroup">
          {(Object.keys(ACCENTS) as AccentName[]).map((name) => {
            const on = accent === name;
            const c = ACCENTS[name][p.dark ? 'dark' : 'light'];
            return (
              <Pressable
                key={name}
                onPress={() => updateSettings({ accent: name })}
                accessibilityRole="radio"
                accessibilityLabel={ACCENTS[name].name}
                accessibilityState={{ checked: on }}
                style={[s.swatchWrap, on ? inset(p, 3) : raised(p, 3)]}
              >
                <View style={[s.swatch, { backgroundColor: c }]}>
                  {on && <Icon name="checkmark" size={20} color="white" />}
                </View>
              </Pressable>
            );
          })}
        </View>
        <View style={[s.preview, { backgroundColor: p.accent }]}>
          <Text style={{ color: 'white', fontSize: 17, fontWeight: '600' }}>Buttons look like this</Text>
        </View>
      </Card>

      <Text style={s.section}>Kanji reviews</Text>
      <Card><KanjiOptions /></Card>
      <Text style={s.note}>You can also change these during a review with the options button.</Text>

      <Text style={s.section}>Courses</Text>
      <Pressable onPress={() => router.push('/courses')} accessibilityRole="button" style={({ pressed }) => [pressed && { opacity: 0.8 }]}>
        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 }}>
          <Icon name="albums-outline" size={22} color={p.accent} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 17, color: p.text }}>Manage courses</Text>
            <Text style={{ fontSize: 13, color: p.secondary }}>Import a course made by an AI, edit, hide or delete</Text>
          </View>
          <Icon name="chevron-forward" size={18} color={p.tertiary} />
        </Card>
      </Pressable>

      <Card style={{ marginTop: 20, gap: 6 }}>
        <Text style={{ fontSize: 17, fontWeight: '600', color: p.text }}>CodeQuest</Text>
        <Text style={{ fontSize: 15, color: p.secondary, lineHeight: 21 }}>
          One lesson a day: short reads, quizzes and coding exercises. Kanji reviews work like Anki.
        </Text>
      </Card>
    </ScrollView>
  );
}
