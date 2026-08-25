import { Href } from 'expo-router';

export type TabRoute = {
  name: 'index' | 'rituals' | 'map' | 'assistant' | 'adhkar' | 'prayer' | 'profile';
  titleAr: string;
  titleEn: string;
  icon: 'home' | 'book' | 'map' | 'chatbubbles' | 'book-heart' | 'time' | 'person';
};

export const TAB_ROUTES: TabRoute[] = [
  { name: 'index', titleAr: 'الرئيسية', titleEn: 'Home', icon: 'home' },
  { name: 'rituals', titleAr: 'مناسكي', titleEn: 'My Rituals', icon: 'book' },
  { name: 'map', titleAr: 'موقعي', titleEn: 'My Location', icon: 'map' },
  { name: 'assistant', titleAr: 'عرفات', titleEn: 'Arafat', icon: 'chatbubbles' },
  { name: 'adhkar', titleAr: 'أذكاري', titleEn: 'My Adhkar', icon: 'book-heart' },
  { name: 'prayer', titleAr: 'صلاتي', titleEn: 'My Prayers', icon: 'time' },
  { name: 'profile', titleAr: 'حسابي', titleEn: 'My Profile', icon: 'person' },
];

export const FEATURE_ROUTES = {
  duas: '/duas' as Href,
  adhkar: '/adhkar' as Href,
  prayer: '/prayer' as Href,
  ritualHajj: '/rituals/hajj' as Href,
  ritualUmrah: '/rituals/umrah' as Href,
  ritualZiyarah: '/rituals/ziyarah' as Href,
} as const;
