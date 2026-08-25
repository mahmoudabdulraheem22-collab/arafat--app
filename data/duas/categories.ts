import { DuaCategory } from '@/types/dua';

/**
 * Category hub for الأدعية والأذكار.
 * Descriptions are UI copy only — not religious rulings.
 */
export const duaCategories: DuaCategory[] = [
  {
    id: 'manasik',
    titleAr: 'أدعية المناسك',
    descriptionAr: 'مرتبة حسب تسلسل العمرة والحج: إحرام، طواف، سعي، عرفة، مزدلفة، ورمي.',
    icon: 'book',
    order: 1,
  },
  {
    id: 'morning',
    titleAr: 'أذكار الصباح',
    descriptionAr: 'أذكار صباحية ثابتة للقراءة دون اتصال.',
    icon: 'sunny',
    order: 2,
  },
  {
    id: 'evening',
    titleAr: 'أذكار المساء',
    descriptionAr: 'أذكار مسائية ثابتة للقراءة دون اتصال.',
    icon: 'moon',
    order: 3,
  },
  {
    id: 'after_prayer',
    titleAr: 'أذكار بعد الصلاة',
    descriptionAr: 'أذكار ما بعد الفريضة بنصوص من الصحيحين.',
    icon: 'checkmark',
    order: 4,
  },
  {
    id: 'istighfar',
    titleAr: 'الاستغفار والتوبة',
    descriptionAr: 'صيغ استغفار ثابتة من السنة.',
    icon: 'heart',
    order: 5,
  },
  {
    id: 'quranic',
    titleAr: 'أدعية من القرآن',
    descriptionAr: 'أدعية قرآنية بذكر موضع الآية.',
    icon: 'document',
    order: 6,
  },
  {
    id: 'prophetic',
    titleAr: 'أدعية نبوية صحيحة',
    descriptionAr: 'أدعية نبوية بمراجع من الصحيحين أو السنن.',
    icon: 'star',
    order: 7,
  },
  {
    id: 'general',
    titleAr: 'أدعية عامة',
    descriptionAr: 'أدعية جامعة للحاج والمعتمر من القرآن والسنة.',
    icon: 'sparkles',
    order: 8,
  },
];

export function getDuaCategory(id: string): DuaCategory | undefined {
  return duaCategories.find((c) => c.id === id);
}
