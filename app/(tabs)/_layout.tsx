import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

import { TabBarIcon } from '@/components/navigation/TabBarIcon';
import { colors } from '@/theme/colors';
import { fontFamilies } from '@/theme/typography';
import { layout } from '@/theme/spacing';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.tabBar.active,
        tabBarInactiveTintColor: colors.tabBar.inactive,
        tabBarLabelStyle: {
          fontFamily: fontFamilies.sansMedium,
          fontSize: 9,
        },
        tabBarStyle: {
          backgroundColor: colors.tabBar.background,
          borderTopColor: colors.tabBar.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? layout.tabBarHeight + 18 : layout.tabBarHeight + 8,
          paddingTop: 6,
          paddingBottom: Platform.OS === 'ios' ? 18 : 8,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'الرئيسية',
          tabBarIcon: ({ color }) => <TabBarIcon name="home-outline" color={color} size={22} />,
          tabBarAccessibilityLabel: 'الرئيسية',
        }}
      />
      <Tabs.Screen
        name="rituals"
        options={{
          title: 'مناسكي',
          tabBarIcon: ({ color }) => <TabBarIcon name="book-outline" color={color} size={22} />,
          tabBarAccessibilityLabel: 'مناسكي',
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'موقعي',
          tabBarIcon: ({ color }) => <TabBarIcon name="map-outline" color={color} size={22} />,
          tabBarAccessibilityLabel: 'موقعي',
        }}
      />
      <Tabs.Screen
        name="assistant"
        options={{
          title: 'عرفات',
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="chatbubbles-outline" color={color} size={22} />
          ),
          tabBarAccessibilityLabel: 'عرفات',
        }}
      />
      <Tabs.Screen
        name="adhkar"
        options={{
          title: 'أذكاري',
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="heart-outline" color={color} size={22} />
          ),
          tabBarAccessibilityLabel: 'أذكاري',
        }}
      />
      <Tabs.Screen
        name="prayer"
        options={{
          title: 'صلاتي',
          tabBarIcon: ({ color }) => <TabBarIcon name="time-outline" color={color} size={22} />,
          tabBarAccessibilityLabel: 'صلاتي',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'حسابي',
          tabBarIcon: ({ color }) => <TabBarIcon name="person-outline" color={color} size={22} />,
          tabBarAccessibilityLabel: 'حسابي',
        }}
      />
    </Tabs>
  );
}
