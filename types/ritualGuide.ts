/**
 * Guided ritual journeys (Hajj / Umrah / Ziyarah).
 * Separate from profile JourneyType to avoid changing home/account models.
 */

export type RitualJourneyId = 'hajj' | 'umrah' | 'ziyarah';

export type HajjNusuk = 'tamattu' | 'qiran' | 'ifrad';

export type RitualRulingKind =
  | 'rukn'
  | 'wajib'
  | 'sunnah'
  | 'mustahabb'
  | 'mubah'
  | 'dhikr_mashru'
  | 'tanbih'
  | 'not_hajj_umrah_rite';

export type RitualContentStatus = 'verified' | 'needs_review' | 'placeholder';

export type SourceVerificationStatus = 'verified' | 'needs-review';

export type RitualSource = {
  collection?: string;
  hadithNumber?: string;
  referenceText?: string;
  url?: string;
  verificationStatus: SourceVerificationStatus;
};

export type RitualAudio = {
  remoteUrl: string | null;
  fileName: string;
  licenseStatus: 'pending' | 'confirmed' | 'unavailable';
  attributionAr: string | null;
};

export type RitualGuideStep = {
  id: string;
  journeyId: RitualJourneyId;
  order: number;
  titleAr: string;
  summaryAr: string;
  detailedAr: string;
  /** ماذا أفعل؟ */
  actionsAr: string[];
  /** الدعاء/الذكر إن ثبت؛ وإلا null */
  dhikrOrDuaAr: string | null;
  /** حقل مصدر للعرض */
  sourceAr: string | null;
  source: RitualSource | null;
  warningsAr: string[];
  rulingKind: RitualRulingKind;
  /** توقيت/يوم الحج عند الحاجة */
  timingAr: string | null;
  /** المكان */
  locationAr: string | null;
  /** تفصيل فقهي مختصر دون تحويل الخلاف إلى قطع */
  fiqhNoteAr: string | null;
  /** ملاحظات تختلف حسب نوع نسك الحج */
  nusukNotesAr?: Partial<Record<HajjNusuk, string>>;
  contentStatus: RitualContentStatus;
  audio: RitualAudio;
};

export type RitualJourneyMeta = {
  id: RitualJourneyId;
  titleAr: string;
  subtitleAr: string;
  icon: 'moon-outline' | 'flower-outline' | 'business-outline';
  guideReady: boolean;
};

export type RitualJourneyProgress = {
  journeyId: RitualJourneyId;
  completedStepIds: string[];
  updatedAt: string | null;
};
