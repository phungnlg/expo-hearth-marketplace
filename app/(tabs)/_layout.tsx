import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Fonts, HC } from '../../src/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: HC.terracotta,
        tabBarInactiveTintColor: HC.muted,
        tabBarStyle: {
          backgroundColor: HC.card,
          borderTopColor: HC.hairline,
          height: 88,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontFamily: Fonts.bodySemi, fontSize: 11.5 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Discover', tabBarIcon: ({ color }) => <MaterialIcons name="explore" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="search"
        options={{ title: 'Search', tabBarIcon: ({ color }) => <MaterialIcons name="search" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="bookings"
        options={{ title: 'Bookings', tabBarIcon: ({ color }) => <MaterialIcons name="event-note" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="messages"
        options={{ title: 'Messages', tabBarIcon: ({ color }) => <MaterialIcons name="chat-bubble-outline" size={24} color={color} /> }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile', tabBarIcon: ({ color }) => <MaterialIcons name="person-outline" size={24} color={color} /> }}
      />
    </Tabs>
  );
}
