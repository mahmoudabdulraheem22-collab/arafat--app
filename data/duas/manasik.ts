import { DuaItem, NeedsReviewEntry } from '@/types/dua';

function audio(id: string) {
  return {
    remoteUrl: null as string | null,
    fileName: `${id}.mp3`,
    licenseStatus: 'pending' as const,
    attributionAr: null as string | null,
  };
}

/**
 * أدعية المناسك — مرتبة حسب تسلسل العمرة ثم ما يختص به الحج.
 * تُعرض للمستخدم فقط عناصر contentStatus = verified.
 */
export const manasikItems: DuaItem[] = [
  {
    id: 'manasik_00_niyyah',
    categoryId: 'manasik',
    titleAr: 'نية العمرة',
    kind: 'sunnah',
    occasionAr: 'عند عقد الإحرام للعمرة من الميقات.',
    textAr: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً.',
    sourceAr: 'صحيح مسلم — كما في مكتبة المصدر، دون رقم مخترع في هذا التطبيق.',
    repetitionCount: 1,
    repetitionNoteAr: 'عند الدخول في النسك. النية محلها القلب، والتلفظ بهذه الصيغة مشروع مع التلبية.',
    audio: audio('manasik_00_niyyah'),
    contentStatus: 'verified',
    order: 0,
  },
  {
    id: 'manasik_01_talbiyah',
    categoryId: 'manasik',
    titleAr: 'التلبية عند الإحرام',
    kind: 'sunnah',
    occasionAr: 'عند عقد الإحرام، وتُستمر في النسك حسب موضعه (انظر موضع انقطاع التلبية).',
    textAr:
      'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ.',
    sourceAr: 'صحيح البخاري (١٥٤٩)، وصحيح مسلم (١١٨٤) — من حديث ابن عمر رضي الله عنهما.',
    repetitionCount: null,
    repetitionNoteAr: 'لا يُحدُّ بعددٍ واحدٍ؛ تُكثر منها ما استطعت حتى موضع انقطاعها في نسكك.',
    audio: audio('manasik_01_talbiyah'),
    contentStatus: 'verified',
    order: 1,
  },
  {
    id: 'manasik_02_enter_masjid',
    categoryId: 'manasik',
    titleAr: 'دعاء دخول المسجد',
    kind: 'sunnah',
    occasionAr: 'عند دخول المسجد الحرام (وهو مسجد)، كما يُقال عند دخول المساجد.',
    textAr:
      'أَعُوذُ بِاللَّهِ الْعَظِيمِ وَبِوَجْهِهِ الْكَرِيمِ وَسُلْطَانِهِ الْقَدِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ.\nاللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.',
    sourceAr:
      'دليل المعتمر للعقيل عند دخول المسجد الحرام. «اللهم افتح لي أبواب رحمتك»: صحيح مسلم (٧١٣). والاستعاذة بصيغة مقاربة: سنن أبي داود (٤٦٦).',
    repetitionCount: 1,
    repetitionNoteAr: 'مرة عند الدخول.',
    audio: audio('manasik_02_enter_masjid'),
    contentStatus: 'verified',
    order: 2,
  },
  {
    id: 'manasik_03_seeing_kaaba',
    categoryId: 'manasik',
    titleAr: 'عند رؤية الكعبة',
    kind: 'guidance',
    occasionAr: 'أول ما يقع بصر الحاج أو المعتمر على الكعبة.',
    textAr:
      'لم يثبت عن النبي ﷺ دعاء مخصوص عند رؤية الكعبة. ويجوز أن تدعو بما تيسر من خيري الدنيا والآخرة، من غير نسبة دعاء معيّن إليه ﷺ دون ثبوت.',
    sourceAr:
      'بيان منهجي: لم يُوقف على حديث صحيح صريح يخصّ دعاءً بعينه عند رؤية الكعبة يُنسب للنبي ﷺ على وجه القطع في هذا التطبيق.',
    repetitionCount: null,
    repetitionNoteAr: null,
    audio: audio('manasik_03_seeing_kaaba'),
    contentStatus: 'verified',
    order: 3,
  },
  {
    id: 'manasik_04_black_stone_takbir',
    categoryId: 'manasik',
    titleAr: 'ما يُقال عند الحجر الأسود',
    kind: 'sunnah',
    occasionAr: 'عند استلام الحجر الأسود أو محاذاته في ابتداء الطواف وفي كل شوط.',
    textAr: 'اللَّهُ أَكْبَرُ.',
    sourceAr:
      'ثبت التكبير عند الحجر الأسود في صفة حج النبي ﷺ؛ انظر صحيح البخاري (١٦١٣) وما في معناه من حديث ابن عباس رضي الله عنهما في استلام الركن والتكبير.',
    repetitionCount: 1,
    repetitionNoteAr: 'يُكبِّر عند محاذاة الحجر في ابتداء كل شوط.',
    audio: audio('manasik_04_black_stone_takbir'),
    contentStatus: 'verified',
    order: 4,
  },
  {
    id: 'manasik_05_between_yamani_and_stone',
    categoryId: 'manasik',
    titleAr: 'بين الركن اليماني والحجر الأسود',
    kind: 'quran',
    occasionAr: 'فيما بين الركن اليماني والحجر الأسود أثناء الطواف.',
    textAr:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
    sourceAr:
      'القرآن الكريم: سورة البقرة، الآية ٢٠١. ورُوي أن النبي ﷺ كان يقول ذلك بين الركن اليماني والحجر: سنن أبي داود (١٨٩٢) من حديث عبد الله بن السائب، وحسّنه غير واحد من أهل العلم.',
    repetitionCount: null,
    repetitionNoteAr: 'يُقال فيما بين الركنين؛ ليس بعدد حصري لكل شوط في هذا التطبيق سوى موضع الرواية.',
    audio: audio('manasik_05_between_yamani_and_stone'),
    contentStatus: 'verified',
    order: 5,
  },
  {
    id: 'manasik_06_during_tawaf',
    categoryId: 'manasik',
    titleAr: 'الذكر والدعاء أثناء الطواف',
    kind: 'guidance',
    occasionAr: 'في أشواط الطواف عامة، غير ما ثبت عند الحجر وبين الركنين.',
    textAr:
      'لم يثبت عن النبي ﷺ دعاء مخصوص لكل شوط من أشواط الطواف. ويجوز للمسلم أن يذكر الله ويدعو بما تيسر من خيري الدنيا والآخرة، من غير إلزام صيغٍ شائعة لم تثبت.',
    sourceAr:
      'إرشاد عملي مبني على عدم ثبوت أدعية مخصصة لكل شوط في الصحيحين وغيرهما على الوجه الذي يُنسب للنبي ﷺ في هذا التطبيق.',
    repetitionCount: null,
    repetitionNoteAr: null,
    audio: audio('manasik_06_during_tawaf'),
    contentStatus: 'verified',
    order: 6,
  },
  {
    id: 'manasik_07_after_tawaf_maqam',
    categoryId: 'manasik',
    titleAr: 'بعد الطواف وركعتا الطواف',
    kind: 'quran',
    occasionAr: 'بعد تمام الطواف؛ يُشرع قصد مقام إبراهيم والصلاة عنده إن تيسّر.',
    textAr:
      'وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى.\n\nثم يُصلّي ركعتين خلف المقام إن أمكن، وإلا ففي أي موضع من الحرم تيسّر.',
    sourceAr:
      'القرآن الكريم: سورة البقرة، الآية ١٢٥. وصفة حج النبي ﷺ في صحيح مسلم (١٢١٨) من حديث جابر رضي الله عنه: قرأ الآية ثم صلّى ركعتين.',
    repetitionCount: 2,
    repetitionNoteAr: 'ركعتان بعد الطواف؛ ليس ذكرًا باللسان بعدد، بل صلاة.',
    audio: audio('manasik_07_after_tawaf_maqam'),
    contentStatus: 'verified',
    order: 7,
  },
  {
    id: 'manasik_08_toward_safa',
    categoryId: 'manasik',
    titleAr: 'عند التوجه إلى الصفا',
    kind: 'quran',
    occasionAr: 'عند الدنوّ من الصفا للبدء بالسعي.',
    textAr:
      'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ.\n\nأبدأ بما بدأ الله به.',
    sourceAr:
      'القرآن الكريم: سورة البقرة، الآية ١٥٨. وقوله ﷺ: «أبدأ بما بدأ الله به» في صحيح مسلم (١٢١٨) من حديث جابر رضي الله عنه في صفة الحج.',
    repetitionCount: 1,
    repetitionNoteAr: 'عند إرادة الصعود إلى الصفا في ابتداء السعي.',
    audio: audio('manasik_08_toward_safa'),
    contentStatus: 'verified',
    order: 8,
  },
  {
    id: 'manasik_09_on_safa_marwah',
    categoryId: 'manasik',
    titleAr: 'الذكر على الصفا والمروة',
    kind: 'sunnah',
    occasionAr: 'على الصفا، وعلى المروة: استقبال القبلة، والذكر والدعاء كما في حديث جابر.',
    textAr:
      'يَسْتَقْبِلُ الْقِبْلَةَ، ثُمَّ يُوَحِّدُ اللَّهَ وَيُكَبِّرُهُ، وَيَقُولُ:\n\nاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ.\n\nلَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ.\n\nثُمَّ يَدْعُو بَيْنَ ذَلِكَ، وَيَفْعَلُ مِثْلَ هَذَا ثَلَاثَ مَرَّاتٍ. وَكَذَلِكَ عَلَى الْمَرْوَةِ.',
    sourceAr: 'صحيح مسلم (١٢١٨) — من حديث جابر بن عبد الله رضي الله عنهما في صفة حجة النبي ﷺ.',
    repetitionCount: 3,
    repetitionNoteAr: 'صيغة التوحيد والذكر تُكرَّر ثلاثًا على الصفا، وثلاثًا على المروة، مع الدعاء فيما بينها كما في الحديث.',
    audio: audio('manasik_09_on_safa_marwah'),
    contentStatus: 'verified',
    order: 9,
  },
  {
    id: 'manasik_10_during_sai',
    categoryId: 'manasik',
    titleAr: 'أثناء السعي بين الصفا والمروة',
    kind: 'guidance',
    occasionAr: 'في أشواط السعي بين العلمين الأخضرين وخارجهما.',
    textAr:
      'لم يثبت عن النبي ﷺ دعاء مخصوص يَلْزم لكل شوط من أشواط السعي. ويجوز أن تدعو بما تيسر من خيري الدنيا والآخرة، مع الذكر العام لله تعالى.',
    sourceAr:
      'إرشاد مبني على عدم إلزام صيغٍ مخصوصة لكل شوط في النصوص الصحيحة المعتمدة هنا؛ والصحيح أن السعي عبادة وذكر ودعاء بما تيسر.',
    repetitionCount: null,
    repetitionNoteAr: null,
    audio: audio('manasik_10_during_sai'),
    contentStatus: 'verified',
    order: 10,
  },
  {
    id: 'manasik_11_talbiyah_cutoff',
    categoryId: 'manasik',
    titleAr: 'متى تُقطع التلبية؟',
    kind: 'guidance',
    occasionAr: 'لبيان وقت انقطاع التلبية بحسب نوع النسك.',
    textAr:
      'العمرة: يقطع المُحرِم التلبية إذا شرع في الطواف (عند استلام الحجر/محاذاته على المشهور عند أهل العلم).\n\nالحج: يستمر في التلبية حتى يرمي جمرة العقبة يوم النحر.',
    sourceAr:
      'انقطاع تلبية الحج عند الرمي: صحيح البخاري (١٦٨٦) وصحيح مسلم (١٢٨١) من حديث الفضل بن عباس رضي الله عنهما. وأما العمرة فعند الشروع في الطواف جرى عليه عمل عامة الفقهاء، ويُنصح بسؤال أهل العلم عند الاشتباه في الصورة.',
    repetitionCount: null,
    repetitionNoteAr: null,
    audio: audio('manasik_11_talbiyah_cutoff'),
    contentStatus: 'verified',
    order: 11,
  },
  {
    id: 'manasik_12_arafah',
    categoryId: 'manasik',
    titleAr: 'خير الدعاء يوم عرفة',
    kind: 'sunnah',
    occasionAr: 'يوم عرفة في الحج؛ يُكثر منه الحاج في ذلك الموقف.',
    textAr:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    sourceAr:
      'سنن الترمذي (٣٥٨٥) من حديث عبد الله بن عمرو رضي الله عنهما، بلفظ: «خير الدعاء دعاء يوم عرفة…» وحسّنه جمع من أهل العلم. ويُشرع أيضًا الإكثار من مطلق الدعاء والذكر في ذلك اليوم.',
    repetitionCount: null,
    repetitionNoteAr: 'يُكثر منه؛ ليس محصورًا بعددٍ في هذا السياق.',
    audio: audio('manasik_12_arafah'),
    contentStatus: 'verified',
    order: 12,
  },
  {
    id: 'manasik_13_mashar',
    categoryId: 'manasik',
    titleAr: 'الذكر عند المشعر الحرام',
    kind: 'quran',
    occasionAr: 'في مزدلفة عند المشعر الحرام بعد الإفاضة من عرفات.',
    textAr:
      'فَإِذَا أَفَضْتُم مِّنْ عَرَفَاتٍ فَاذْكُرُوا اللَّهَ عِندَ الْمَشْعَرِ الْحَرَامِ ۖ وَاذْكُرُوهُ كَمَا هَدَاكُمْ وَإِن كُنتُم مِّن قَبْلِهِ لَمِنَ الضَّالِّينَ.',
    sourceAr:
      'القرآن الكريم: سورة البقرة، الآية ١٩٨. وثبت في صفة الحج وقوف النبي ﷺ بالمشعر وذِكره لله، انظر صحيح مسلم (١٢١٨) من حديث جابر.',
    repetitionCount: null,
    repetitionNoteAr: null,
    audio: audio('manasik_13_mashar'),
    contentStatus: 'verified',
    order: 13,
  },
  {
    id: 'manasik_14_ramy',
    categoryId: 'manasik',
    titleAr: 'التكبير عند رمي الجمرات',
    kind: 'sunnah',
    occasionAr: 'مع كل حصاة عند رمي جمرة العقبة وسائر الجمرات.',
    textAr: 'اللَّهُ أَكْبَرُ.',
    sourceAr:
      'ثبت التكبير مع الرمي في صفة حج النبي ﷺ؛ انظر صحيح البخاري (١٧٥٠) وصحيح مسلم (١٢٩٦) وما في معناهما من حديث جابر وابن مسعود رضي الله عنهم.',
    repetitionCount: 1,
    repetitionNoteAr: 'تكبيرة مع كل حصاة (سبع حصيات لكل جمرة في موضعها).',
    audio: audio('manasik_14_ramy'),
    contentStatus: 'verified',
    order: 14,
  },
  {
    id: 'manasik_15_general_dua',
    categoryId: 'manasik',
    titleAr: 'الدعاء بما تيسّر في المناسك',
    kind: 'general_allowed',
    occasionAr: 'في أي موضع من النسك لم يثبت فيه دعاء مخصوص.',
    textAr:
      'لم يثبت عن النبي ﷺ دعاء مخصوص لهذا الموضع، ويجوز أن تدعو بما تيسر من خيري الدنيا والآخرة.\n\nولا تُستبدل هذه القاعدة بأدعية منتشرة منسوبة إليه ﷺ من غير ثبوت.',
    sourceAr:
      'قاعدة عملية في مواضع عدم الثبوت؛ مستندها عدم إلزام ما لم يثبت، مع أصل مشروعية الدعاء في العبادة.',
    repetitionCount: null,
    repetitionNoteAr: null,
    audio: audio('manasik_15_general_dua'),
    contentStatus: 'verified',
    order: 15,
  },
  {
    id: 'manasik_16_halq_dua',
    categoryId: 'manasik',
    titleAr: 'دعاء النبي ﷺ للمحلّقين',
    kind: 'sunnah',
    occasionAr:
      'يُستحضر فضله عند الحلق أو التقصير. هذا دعاء النبي ﷺ للمحلّقين ثم للمقصّرين، وليس صيغةً يلزم المعتمر تكرارها وهو يحلق.',
    textAr:
      'اللَّهُمَّ اغْفِرْ لِلْمُحَلِّقِينَ، اللَّهُمَّ اغْفِرْ لِلْمُحَلِّقِينَ، اللَّهُمَّ اغْفِرْ لِلْمُحَلِّقِينَ وَالْمُقَصِّرِينَ.',
    sourceAr: 'متفق عليه — كما في مكتبة المصدر وخطوات المناسك، دون رقم مخترع.',
    repetitionCount: 3,
    repetitionNoteAr: 'في الرواية: دعا للمحلّقين ثلاثًا ثم أدخل المقصّرين.',
    audio: audio('manasik_16_halq_dua'),
    contentStatus: 'verified',
    order: 16,
  },
];

/**
 * عناصر لم تُعرض للمستخدم لوجود تردد في صحة النسبة أو التفصيل.
 * لا تُدرَج في واجهة التطبيق.
 */
export const manasikNeedsReview: NeedsReviewEntry[] = [
  {
    id: 'nr_kaaba_special_dua_formulas',
    titleAr: 'صيغ منتشرة عند رؤية الكعبة منسوبة للنبي ﷺ',
    reasonAr:
      'يوجد تردد واسع في ثبوت دعاء مخصوص عند رؤية الكعبة؛ لم تُنشَر للمستخدم أي صيغة منسوبة إليه ﷺ.',
  },
  {
    id: 'nr_black_stone_long_dua',
    titleAr: 'دعاء: اللهم إيمانًا بك وتصديقًا بكتابك… عند الحجر',
    reasonAr:
      'يُتنازع في ثبوتها ودرجته؛ لم تُعرض كنصّ ثابت عن النبي ﷺ في هذا التطبيق إلى حين مراجعة أدق.',
  },
  {
    id: 'nr_tawaf_per_shawt_lists',
    titleAr: 'أدعية مخصصة لكل شوط من أشواط الطواف',
    reasonAr: 'لا دليل على تخصيص كل شوط بدعاء معيّن عن النبي ﷺ؛ مُنعت عمدًا.',
  },
  {
    id: 'nr_two_rakahs_specific_surahs',
    titleAr: 'تعيين سورتي الكافرون والإخلاص بعد الطواف على وجه الجزم',
    reasonAr:
      'ركعتا الطواف ثابتة من حديث جابر في مسلم مع قراءة آية المقام، أما تعيين السورتين ففيه تردد/خلاف في درجة الإسناد الشائع؛ لم يُجزم به هنا.',
  },
  {
    id: 'nr_sai_green_light_specific_dhikr',
    titleAr: 'ذكر مخصوص بين العلمين الأخضرين منسوب إلى النبي ﷺ',
    reasonAr: 'الهرولة ثابتة بين العلمين في الجملة، أما ذكر لفظي مخصوص لازِم فمحل تردد؛ لم يُضف.',
  },
  {
    id: 'nr_dalil_selected_duas_ocr',
    titleAr: 'بقية أدعية دليل المعتمر المختارة',
    reasonAr:
      'صفحات «أدعية مختارة» في الكتيب لم تُستخرج بوضوح بسبب جودة المسح؛ أُضيف ما طابق نصوصًا ثابتة معروفة (العفو والعافية، عافني في بدني، أصلح لي ديني). لم تُنسب بقية الصيغ إلى النبي ﷺ حتى تُراجع من أصل مطبوع أوضح.',
  },
  {
    id: 'nr_entering_makkah_hakim',
    titleAr: 'دعاء دخول مكة: اللهم هذا حرمك وأمنك…',
    reasonAr:
      'المصدر ينسبه للمستدرك للحاكم دون رقم، وفي ثبوته تردد واسع؛ لم يُعرض كنصّ ثابت عن النبي ﷺ.',
  },
  {
    id: 'nr_zamzam_hakim',
    titleAr: 'دعاء زمزم: اللهم إني أسألك علمًا نافعًا…',
    reasonAr:
      'المصدر ينسبه للمستدرك للحاكم دون رقم؛ لم يُجزم بنسبته إلى النبي ﷺ في هذا التطبيق. يجوز الدعاء بمعناه بما تيسّر.',
  },
  {
    id: 'nr_agent_unverified_formulas',
    titleAr: 'صيغ وكيل المصدر: اللهم إني أريد العمرة فيسّرها لي / اللهم زد هذا البيت تشريفًا',
    reasonAr:
      'وردت في قاعدة معرفة الوكيل بلا مرجع حديثي؛ لم تُنسب للنبي ﷺ ولم تُعرض في المكتبة.',
  },
  {
    id: 'nr_istighfar_hayy_qayyum',
    titleAr: 'أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه',
    reasonAr:
      'المصدر يذكر سنن الترمذي دون رقم، والصيغة تتعدد في الروايات؛ أُجّلت حتى مراجعة إسناد أوضح.',
  },
];
