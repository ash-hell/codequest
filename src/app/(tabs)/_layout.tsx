import { Tabs } from 'expo-router';
import { type ColorValue } from 'react-native';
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
      <Tabs.Screen name="index" options={{ title: 'Code', tabBarIcon: (t: TabIconProps) => <TabIcon name="code-slash" {...t} />, headerRight: () => <StatsBar />, headerRightContainerStyle: { paddingRight: 16 } }} />
      <Tabs.Screen name="languages" options={{ title: 'Languages', tabBarIcon: (t: TabIconProps) => <TabIcon name="language" {...t} /> }} />
      <Tabs.Screen name="other" options={{ title: 'Other', tabBarIcon: (t: TabIconProps) => <TabIcon name="apps" {...t} /> }} />
      <Tabs.Screen name="stats" options={{ title: 'Stats', tabBarIcon: (t: TabIconProps) => <TabIcon name="stats-chart" {...t} /> }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: (t: TabIconProps) => <TabIcon name="settings" {...t} /> }} />
    </Tabs>
  );
}
