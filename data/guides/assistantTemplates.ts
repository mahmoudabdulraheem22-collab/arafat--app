/**
 * قوالب أسئلة جاهزة لشاشة المساعد — مستوحاة من AgentPage في مشروع رفيق عمرة ذكي
 * (تصنيفات: مناسك / أدعية / أماكن / فقه)، مع ربط كل سؤال بمحتوى محلي في التطبيق.
 */

export type AssistantTemplateQuestion = {
  id: string;
  textAr: string;
  /** معرّفات معرفة محلية: faq:… أو ritual:… أو dua:… أو map:… */
  knowledgeIds: string[];
};

export type AssistantTemplateCategory = {
  id: string;
  labelAr: string;
  questions: AssistantTemplateQuestion[];
};

export const ASSISTANT_WELCOME_AR =
  'السلام عليكم ورحمة الله.\nأنا عرفات، رفيقك في العمرة والحج.\nاختر سؤالًا جاهزًا من القوالب، أو اكتب سؤالك — أجيب من دليل المعتمر ومناسك وأذكار وخريطة التطبيق.\nلست مفتياً.';

export const ASSISTANT_TEMPLATE_CATEGORIES: AssistantTemplateCategory[] = [
  {
    id: 'manasik',
    labelAr: 'المناسك',
    questions: [
      {
        id: 'sq1',
        textAr: 'ما هي خطوات العمرة؟',
        knowledgeIds: ['faq:faq_umrah_steps'],
      },
      {
        id: 'sq2',
        textAr: 'كيف أؤدي السعي؟',
        knowledgeIds: ['faq:faq_sai'],
      },
      {
        id: 'sq3',
        textAr: 'ما هي شروط الإحرام؟',
        knowledgeIds: ['faq:faq_before_ihram', 'faq:faq_niyyah'],
      },
      {
        id: 'sq4',
        textAr: 'ما هي المواقيت؟',
        knowledgeIds: ['faq:faq_miqat'],
      },
    ],
  },
  {
    id: 'adiya',
    labelAr: 'الأدعية',
    questions: [
      {
        id: 'sq5',
        textAr: 'ما دعاء الطواف؟',
        knowledgeIds: ['faq:faq_tawaf_dua', 'dua:manasik_05_between_yamani_and_stone'],
      },
      {
        id: 'sq6',
        textAr: 'ما دعاء الإحرام؟',
        knowledgeIds: ['faq:faq_niyyah', 'faq:faq_talbiyah_time', 'dua:manasik_01_talbiyah'],
      },
      {
        id: 'sq7',
        textAr: 'ما دعاء رؤية الكعبة؟',
        knowledgeIds: ['dua:manasik_03_seeing_kaaba'],
      },
      {
        id: 'sq8',
        textAr: 'ما دعاء الصفا والمروة؟',
        knowledgeIds: ['faq:faq_sai', 'dua:manasik_09_on_safa_marwah'],
      },
    ],
  },
  {
    id: 'amakin',
    labelAr: 'الأماكن',
    questions: [
      {
        id: 'sq9',
        textAr: 'ما هو المسجد الحرام؟',
        knowledgeIds: ['map:masjid_al_haram', 'faq:faq_enter_haram'],
      },
      {
        id: 'sq10',
        textAr: 'ما فضل ماء زمزم؟',
        knowledgeIds: ['faq:faq_zamzam', 'map:zamzam'],
      },
      {
        id: 'sq11',
        textAr: 'ما هي الكعبة المشرفة؟',
        knowledgeIds: ['map:kaaba', 'faq:faq_tawaf'],
      },
      {
        id: 'sq12',
        textAr: 'أين مواقيت الإحرام؟',
        knowledgeIds: ['faq:faq_miqat'],
      },
    ],
  },
  {
    id: 'fiqh',
    labelAr: 'الفقه والإرشاد',
    questions: [
      {
        id: 'sqf1',
        textAr: 'ما هي محظورات الإحرام؟',
        knowledgeIds: ['faq:faq_prohibitions'],
      },
      {
        id: 'sqf2',
        textAr: 'ما الفدية عند ارتكاب المحظورات؟',
        knowledgeIds: ['faq:faq_fidyah'],
      },
      {
        id: 'sqf3',
        textAr: 'ما أحكام المرأة في العمرة؟',
        knowledgeIds: ['faq:faq_woman_umrah'],
      },
      {
        id: 'sqf4',
        textAr: 'ماذا يجوز للمحرم؟',
        knowledgeIds: ['faq:faq_allowed_ihram'],
      },
    ],
  },
];

export function flattenAssistantTemplates(): AssistantTemplateQuestion[] {
  return ASSISTANT_TEMPLATE_CATEGORIES.flatMap((c) => c.questions);
}

export function findTemplateByQuestion(textAr: string): AssistantTemplateQuestion | null {
  const n = textAr.trim();
  if (!n) return null;
  return (
    flattenAssistantTemplates().find(
      (q) => q.textAr === n || q.textAr.replace(/\s+/g, '') === n.replace(/\s+/g, '')
    ) ?? null
  );
}
