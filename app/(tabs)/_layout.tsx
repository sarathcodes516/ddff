import { Tabs } from 'expo-router';
import { Leaf } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          display: 'none',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Krishi Mithram',
          tabBarIcon: ({ size, color }) => (
            <Leaf size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="mandi-prices"
        options={{
          href: null, // Hide from tab bar
        }}
      />
      <Tabs.Screen
        name="irrigation"
        options={{
          href: null, // Hide from tab bar
        }}
      />
      <Tabs.Screen
        name="agri-officer"
        options={{
          href: null, // Hide from tab bar
        }}
      />
      <Tabs.Screen
        name="language"
        options={{
          href: null, // Hide from tab bar
        }}
      />
      <Tabs.Screen
        name="chat-history"
        options={{
          href: null, // Hide from tab bar
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          href: null, // Hide from tab bar
        }}
      />
    </Tabs>
  );
}