import { Tabs } from 'expo-router';
import { Text, type ColorValue } from 'react-native';
import { Icon, StatsBar } from '../../components/ui';
import { usePalette } from '../../lib/theme';

type IconName = React.ComponentProps<typeof Icon>['name'];
type TabIconProps = { color: ColorValue; size: number; focused: boolean };

function TabIcon({ name, color, size, focused }: TabIconProps & { name: IconName }) {
  return <Icon name={(focused ? name : `${name}-outline`) as IconName} size={size} color={color as string} />;
}

export default function TabsLayout() {
  const p = usePalette();
  return (
    <Tabs
      screenOptions={{
        headerShadowVisible: false,
        headerTitleStyle: { fontWeight: '700', fontSize: 20 },
        headerTitleAlign: 'left',
        tabBarActiveTintColor: p.accent,
        tabBarInactiveTintColor: p.tertiary,
        tabBarStyle: { backgroundColor: p.bg, borderTopWidth: 0, elevation: 0 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Learn', tabBarIcon: (t: TabIconProps) => <TabIcon name="code-slash" {...t} />, headerRight: () => <StatsBar />, headerRightContainerStyle: { paddingRight: 16 } }} />
      <Tabs.Screen name="library" options={{ title: 'Library', tabBarIcon: (t: TabIconProps) => <TabIcon name="library" {...t} /> }} />
      <Tabs.Screen
        name="kanji"
        options={{
          title: 'Kanji',
          tabBarIcon: ({ color, size }) => <Text style={{ color: color as string, fontSize: size - 4, fontWeight: '600' }}>漢</Text>,
        }}
      />
      <Tabs.Screen name="stats" options={{ title: 'Stats', tabBarIcon: (t: TabIconProps) => <TabIcon name="stats-chart" {...t} /> }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: (t: TabIconProps) => <TabIcon name="settings" {...t} /> }} />
    </Tabs>
  );
}
