export type QuickAccessItem = {
  id: string;
  titleAr: string;
  subtitleAr: string;
  href: '/rituals' | '/map' | '/assistant' | '/duas' | '/adhkar' | '/prayer';
  tone: 'green' | 'gold' | 'ivory';
  icon: 'book' | 'map' | 'chatbubbles' | 'heart' | 'time';
};

export const quickAccessItems: QuickAccessItem[] = [
  {
    id: 'rituals',
    titleAr: 'مناسكي',
    subtitleAr: 'الحج والعمرة خطوة بخطوة',
    href: '/rituals',
    tone: 'green',
    icon: 'book',
  },
  {
    id: 'duas',
    titleAr: 'أذكاري',
    subtitleAr: 'مكتبة أدعية وأذكار',
    href: '/adhkar',
    tone: 'gold',
    icon: 'heart',
  },
  {
    id: 'map',
    titleAr: 'موقعي',
    subtitleAr: 'المشاعر والمواقع المقدسة',
    href: '/map',
    tone: 'ivory',
    icon: 'map',
  },
  {
    id: 'assistant',
    titleAr: 'عرفات',
    subtitleAr: 'رفيقك من محتوى التطبيق',
    href: '/assistant',
    tone: 'green',
    icon: 'chatbubbles',
  },
  {
    id: 'prayer',
    titleAr: 'صلاتي',
    subtitleAr: 'الصلاة القادمة والعدّ التنازلي',
    href: '/prayer',
    tone: 'gold',
    icon: 'time',
  },
];
