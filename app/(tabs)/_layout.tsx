import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name={'index'}
        options={{
          title: 'Color',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="colorize" size={32} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name={'settings-page'}
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="settings" size={32} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
