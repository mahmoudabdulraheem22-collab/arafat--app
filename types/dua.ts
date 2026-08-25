/**
 * أدعية وأذكار — types.
 */

export type DuaCategoryId =
  | 'manasik'
  | 'morning'
  | 'evening'
  | 'after_prayer'
  | 'istighfar'
  | 'quranic'
  | 'prophetic'
  | 'general';

export type AudioLicenseStatus = 'pending' | 'confirmed' | 'unavailable';

export type ContentReviewStatus = 'placeholder' | 'needs_review' | 'verified';

/**
 * Visual/content classification for pilgrims.
 * - quran: آية أو آيات
 * - sunnah: ذكر/دعاء ثابت من السنة
 * - guidance: تنبيه أو إرشاد عند عدم ثبوت دعاء مخصوص
 * - general_allowed: بيان جواز الدعاء بما تيسّر (ليس نصًا منسوبًا للنبي ﷺ)
 */
export type DuaContentKind = 'quran' | 'sunnah' | 'guidance' | 'general_allowed';

export type DuaAudio = {
  remoteUrl: string | null;
  fileName: string;
  licenseStatus: AudioLicenseStatus;
  attributionAr: string | null;
};

export type DuaItem = {
  id: string;
  categoryId: DuaCategoryId;
  titleAr: string;
  textAr: string;
  sourceAr: string | null;
  /** موضع القول أو وقته — مختصر */
  occasionAr: string | null;
  repetitionCount: number | null;
  /** عند التكرار: توضيح إن كان ثابتًا شرعًا أو مجرد عدد مأثور في الحديث */
  repetitionNoteAr: string | null;
  kind: DuaContentKind;
  audio: DuaAudio;
  contentStatus: ContentReviewStatus;
  order: number;
};

export type DuaCategory = {
  id: DuaCategoryId;
  titleAr: string;
  descriptionAr: string;
  icon: 'book' | 'sunny' | 'moon' | 'checkmark' | 'heart' | 'document' | 'star' | 'sparkles';
  order: number;
};

export type DownloadedAudioRecord = {
  itemId: string;
  localUri: string;
  remoteUrl: string;
  downloadedAt: string;
};

export type NeedsReviewEntry = {
  id: string;
  titleAr: string;
  reasonAr: string;
};
