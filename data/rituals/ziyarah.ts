import { RitualGuideStep } from '@/types/ritualGuide';
import {
  ENTER_MASJID_DUA_AR,
  pendingAudio,
  sourceNeedsReview,
  sourceVerified,
  TRAVEL_DUA_AR,
} from './shared';

/**
 * زيارة المسجد النبوي بالمدينة — سنة مستقلة، ليست من أركان/واجبات/شروط الحج أو العمرة.
 */
export const ziyarahSteps: RitualGuideStep[] = [
  {
    id: 'ziyarah_01_before_arrival',
    journeyId: 'ziyarah',
    order: 1,
    titleAr: 'قبل الوصول إلى المدينة',
    summaryAr: 'استعد لسفرك، واعلم أن زيارة المسجد النبوي سنة مستقلة وليست من أركان الحج ولا واجباته ولا شروط صحته.',
    detailedAr:
      'الغرض المشروع من هذه الرحلة زيارة المسجد النبوي والصلاة فيه. ليست الزيارة مشروطة بقصد قبرٍ بمفرده كغاية السفر. ثم إن تيسّر السلام على النبي ﷺ وصاحبيه فمن الأدب المشروع دون غلوّ.',
    actionsAr: [
      'ادعُ بدعاء السفر عند الركوب إن تيسّر.',
      'نوِ زيارة المسجد النبوي والتقرب إلى الله.',
      'تيقّن أن ترك الزيارة لا يبطل الحج ولا العمرة.',
    ],
    dhikrOrDuaAr: TRAVEL_DUA_AR,
    sourceAr: 'الزخرف ١٣–١٤؛ صحيح مسلم (١٣٤٢) من حديث ابن عمر في دعاء السفر.',
    source: sourceVerified('القرآن الزخرف ١٣–١٤؛ صحيح مسلم ١٣٤٢', {
      collection: 'القرآن / مسلم',
      hadithNumber: '1342',
    }),
    warningsAr: [
      'زيارة المسجد النبوي سنة مستقلة، وليست من أركان الحج ولا واجباته ولا شروط صحته.',
      'لا تجعل غاية سفرك تعظيمًا لغلوّ عند القبور.',
    ],
    rulingKind: 'not_hajj_umrah_rite',
    timingAr: null,
    locationAr: 'قبل الوصول',
    fiqhNoteAr: null,
    contentStatus: 'verified',
    audio: pendingAudio('ziyarah_01_before_arrival'),
  },
  {
    id: 'ziyarah_02_enter_madinah',
    journeyId: 'ziyarah',
    order: 2,
    titleAr: 'دخول المدينة المنورة',
    summaryAr: 'ادخل بسكينة. لم يثبت دعاء مخصوص لدخول المدينة.',
    detailedAr:
      'ليس في السنة الثابتة دعاء مخصوص بلفظ معيّن لدخول مدينة النبي ﷺ يُرفع للمستخدم كصيغة لازمة. يكفي الذكر والدعاء بما تيسر.',
    actionsAr: ['ادخل بوقار.', 'أكثر من الصلاة على النبي ﷺ بما تيسر.', 'لا تخترع صيغة دخول إلزامية.'],
    dhikrOrDuaAr:
      'لم يثبت عن النبي ﷺ دعاء مخصوص لدخول المدينة. ويجوز أن تدعو بما تيسر من خيري الدنيا والآخرة.',
    sourceAr: 'بيان عدم ثبوت دعاء مخصوص لدخول المدينة.',
    source: sourceVerified('بيان منهجي: لا دعاء مخصوص ثابت لدخول المدينة يُعرض هنا كصيغة لازمة.'),
    warningsAr: ['لا تسمِّ عادةً محليةً سنّةً بلا دليل.'],
    rulingKind: 'mubah',
    timingAr: null,
    locationAr: 'المدينة المنورة',
    fiqhNoteAr: null,
    contentStatus: 'verified',
    audio: pendingAudio('ziyarah_02_enter_madinah'),
  },
  {
    id: 'ziyarah_03_prophets_mosque',
    journeyId: 'ziyarah',
    order: 3,
    titleAr: 'التوجه إلى المسجد النبوي ﷺ',
    summaryAr: 'صلِّ في المسجد النبوي؛ فضله ثابت. ادخل بدعاء المسجد وقدّم تحيته إن تيسّر.',
    detailedAr:
      'الصلاة في مسجد النبي ﷺ مضاعفة الفضل كما في الصحيحين. ادخل بسكينة، وادعُ بدعاء دخول المسجد، وصلِّ تحية المسجد إن لم يمنع مانع.',
    actionsAr: [
      'اقصد المسجد النبوي.',
      'قل دعاء الدخول.',
      'صلِّ تحية المسجد إن تيسّر.',
      'التزم التنظيم الرسمي.',
    ],
    dhikrOrDuaAr:
      ENTER_MASJID_DUA_AR +
      '\n\nصَلَاةٌ فِي مَسْجِدِي هَذَا خَيْرٌ مِنْ أَلْفِ صَلَاةٍ فِيمَا سِوَاهُ إِلَّا الْمَسْجِدَ الْحَرَامَ.',
    sourceAr: 'مسلم ٧١٣؛ البخاري ١١٩٠؛ مسلم ١٣٩٤.',
    source: sourceVerified('مسلم ٧١٣؛ البخاري ١١٩٠؛ مسلم ١٣٩٤', {
      collection: 'البخاري / مسلم',
      hadithNumber: '1190 / 1394 / 713',
    }),
    warningsAr: [],
    rulingKind: 'sunnah',
    timingAr: null,
    locationAr: 'المسجد النبوي',
    fiqhNoteAr: null,
    contentStatus: 'verified',
    audio: pendingAudio('ziyarah_03_prophets_mosque'),
  },
  {
    id: 'ziyarah_04_salam_prophet',
    journeyId: 'ziyarah',
    order: 4,
    titleAr: 'السلام على النبي ﷺ وصاحبيه',
    summaryAr: 'بعد قصد المسجد، إن تيسّر: سلّم سلامًا موجزًا محترمًا على النبي ﷺ ثم أبي بكر ثم عمر.',
    detailedAr:
      'ليس المطلوب صيغةً طويلةً إلزامية. يكفي سلام بسيط مهذّب. لا غلوّ ولا طلب حاجات من الأموات، ولا شعائر مخترعة.',
    actionsAr: [
      'قف بأدب حسب التنظيم.',
      'قل سلامًا موجزًا على النبي ﷺ.',
      'ثم على أبي بكر، ثم على عمر رضي الله عنهما.',
      'لا تتزاحم ولا ترفع صوتًا مؤذيًا.',
    ],
    dhikrOrDuaAr:
      'السلام عليك يا رسول الله.\n\nالسلام عليك يا أبا بكر.\n\nالسلام عليك يا عمر.\n\nثم ادعُ الله بما تيسر من غير توسل ممنوع.',
    sourceAr:
      'أصل السلام على النبي ﷺ في التشهد في الصحيحين. والزيادة المطوّلة ليست شرطًا ولا تُعرض هنا كسنّة ملزمة.',
    source: sourceVerified(
      'أصل السلام في التشهد في الصحيحين؛ صيغة موجزة للأدب عند الزيارة دون إلزام صيغة مطوّلة.'
    ),
    warningsAr: [
      'لا تجعل الزيارة غلوًا أو تمسيحًا أو صراخًا.',
      'لا تطلب الحاجات من القبور.',
    ],
    rulingKind: 'sunnah',
    timingAr: null,
    locationAr: 'عند الحجرة الشريفة حسب التنظيم',
    fiqhNoteAr: null,
    contentStatus: 'verified',
    audio: pendingAudio('ziyarah_04_salam_prophet'),
  },
  {
    id: 'ziyarah_05_rawdah',
    journeyId: 'ziyarah',
    order: 5,
    titleAr: 'الروضة الشريفة',
    summaryAr: 'فضل الروضة ثابت. صلِّ فيها إن تيسّر بلا إيذاء، وليست واجبة.',
    detailedAr:
      'ما بين بيت النبي ﷺ ومنبره روضة من رياض الجنة كما في الصحيحين. الدخول قد يُنظَّم بمواعيد؛ وليس شرطًا للحج أو العمرة أو لصحة زيارة المسجد.',
    actionsAr: [
      'صلِّ فيها إن تيسّر دون مزاحمة.',
      'التزم التعليمات الرسمية.',
      'إن لم تدخل فلا حرج في أصل زيارتك للمسجد.',
    ],
    dhikrOrDuaAr: 'مَا بَيْنَ بَيْتِي وَمِنْبَرِي رَوْضَةٌ مِنْ رِيَاضِ الْجَنَّةِ.',
    sourceAr: 'صحيح البخاري (١١٩٦)، صحيح مسلم (١٣٩١).',
    source: sourceVerified('البخاري ١١٩٦، مسلم ١٣٩١', {
      collection: 'البخاري / مسلم',
      hadithNumber: '1196 / 1391',
    }),
    warningsAr: [
      'دخول الروضة ليس واجبًا، ولا من مناسك الحج/العمرة، ولا شرطًا لصحة الزيارة.',
    ],
    rulingKind: 'mustahabb',
    timingAr: null,
    locationAr: 'الروضة في المسجد النبوي',
    fiqhNoteAr: null,
    contentStatus: 'verified',
    audio: pendingAudio('ziyarah_05_rawdah'),
  },
  {
    id: 'ziyarah_06_quba',
    journeyId: 'ziyarah',
    order: 6,
    titleAr: 'مسجد قباء',
    summaryAr: 'يُستحب إتيان قباء والصلاة فيه كما ثبت في الصحيحين.',
    detailedAr:
      'كان النبي ﷺ يأتي مسجد قباء فيصلّي فيه. نكتفي بهذا الثابت، ولا نضيف وعودًا شعبية غير محققة هنا.',
    actionsAr: ['اقصد قباء عند التيسر.', 'صلِّ فيه ما تيسر.'],
    dhikrOrDuaAr: null,
    sourceAr: 'البخاري (١١٩٣)، مسلم (١٣٩٩) من حديث ابن عمر.',
    source: sourceVerified('البخاري ١١٩٣، مسلم ١٣٩٩', {
      collection: 'البخاري / مسلم',
      hadithNumber: '1193 / 1399',
    }),
    warningsAr: ['لا تُضِف فضائل غير ثابتة بلفظك كأنها حديث.'],
    rulingKind: 'sunnah',
    timingAr: null,
    locationAr: 'مسجد قباء',
    fiqhNoteAr: null,
    contentStatus: 'verified',
    audio: pendingAudio('ziyarah_06_quba'),
  },
  {
    id: 'ziyarah_07_baqi',
    journeyId: 'ziyarah',
    order: 7,
    titleAr: 'مقبرة البقيع',
    summaryAr: 'زر للاتعاظ، وسلّم وادعُ للأموات — لا تدعُهم.',
    detailedAr:
      'آداب القبور: السلام والدعاء للأموات بالعافية. يحرم طلب الحاجات من الموتى أو دعاؤهم من دون الله.',
    actionsAr: [
      'ادخل بسكينة.',
      'قل دعاء أهل القبور الثابت.',
      'ادعُ للمؤمنين ولا تطلب من الموتى شيئًا.',
    ],
    dhikrOrDuaAr:
      'السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ.',
    sourceAr: 'صحيح مسلم (٩٧٥).',
    source: sourceVerified('صحيح مسلم ٩٧٥', { collection: 'مسلم', hadithNumber: '975' }),
    warningsAr: ['الدعاء للأموات مشروع؛ دعاؤهم أو سؤالهم محرّم.'],
    rulingKind: 'sunnah',
    timingAr: null,
    locationAr: 'البقيع',
    fiqhNoteAr: null,
    contentStatus: 'verified',
    audio: pendingAudio('ziyarah_07_baqi'),
  },
  {
    id: 'ziyarah_08_uhud',
    journeyId: 'ziyarah',
    order: 8,
    titleAr: 'شهداء أُحد',
    summaryAr: 'زر للاتعاظ بآداب المقابر. لا تخترع طقوسًا.',
    detailedAr:
      'ثبت في الصحيحين محبة النبي ﷺ لجبل أحد. زيارة الشهداء تكون بسكينة ودعاء مشروع للمؤمنين بلا صيغ مخترعة.',
    actionsAr: ['زر بوقار.', 'ادعُ للمؤمنين.', 'لا تؤسّس طقسًا خاصًا بلا دليل.'],
    dhikrOrDuaAr:
      'يُكتفى بآداب زيارة القبور والدعاء المشروع. لا صيغة إلزامية خاصة بشهداء أحد في هذا التطبيق.',
    sourceAr: '«أُحُدٌ جَبَلٌ يُحِبُّنَا وَنُحِبُّهُ» — البخاري (٤٤٢٢)، مسلم (١٣٩٣).',
    source: sourceVerified('البخاري ٤٤٢٢، مسلم ١٣٩٣', {
      collection: 'البخاري / مسلم',
      hadithNumber: '4422 / 1393',
    }),
    warningsAr: ['لا صراخ ولا بدع ولا مزاحمة مضرة.'],
    rulingKind: 'mubah',
    timingAr: null,
    locationAr: 'جبل أحد / شهداء أحد',
    fiqhNoteAr: null,
    contentStatus: 'verified',
    audio: pendingAudio('ziyarah_08_uhud'),
  },
  {
    id: 'ziyarah_09_leaving',
    journeyId: 'ziyarah',
    order: 9,
    titleAr: 'مغادرة المدينة',
    summaryAr: 'غادر بشكر. لا طقس وداعي إلزامي مخترَع.',
    detailedAr:
      'يشكر العبد ربه. وليس هناك في السنة طقس وداعي واجب مخصوص لصورة محددة عند الخروج من المدينة لكل زائر.',
    actionsAr: [
      'احمد الله.',
      'صلِّ في المسجد قبل المغادرة إن تيسّر من غير اعتقاد وجوب وداع مخترَع.',
      'التزم آداب السفر.',
    ],
    dhikrOrDuaAr:
      'لم يثبت طقس وداعي إلزامي بخصوص مغادرة المدينة بهذه الهيئة. ويجوز الدعاء والشكر بما تيسر.',
    sourceAr: 'بيان عدم ثبوت شعيرة وداعية واجبة خاصة.',
    source: sourceVerified('بيان منهجي: لا وداع واجب مخترَع خاص بالمدينة.'),
    warningsAr: [],
    rulingKind: 'mubah',
    timingAr: null,
    locationAr: null,
    fiqhNoteAr: null,
    contentStatus: 'verified',
    audio: pendingAudio('ziyarah_09_leaving'),
  },
];

export const ziyarahNeedsReviewNotes = [
  {
    id: 'nr_long_grave_formulas',
    titleAr: 'الصيغ المطوّلة عند الحجرة',
    reasonAr: 'لم تُعرض كسنّة ملزمة؛ اكتُفي بسلام موجز.',
  },
  {
    id: 'nr_edition_numbering',
    titleAr: 'اختلاف الترقيم بين الطبعات',
    reasonAr: 'الأرقام المعروضة وفق الترقيم الشائع؛ قد تختلف في بعض الطبعات.',
  },
];

export function getZiyarahSteps(): RitualGuideStep[] {
  return [...ziyarahSteps]
    .filter((s) => s.contentStatus === 'verified')
    .sort((a, b) => a.order - b.order);
}

export function getZiyarahStep(stepId: string): RitualGuideStep | undefined {
  return getZiyarahSteps().find((s) => s.id === stepId);
}
