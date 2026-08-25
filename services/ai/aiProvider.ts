/**
 * مساعد عرفات — رفيق محلي يعتمد على محتوى التطبيق.
 * لا أسرار ولا خادم خارجي في هذه المرحلة.
 */

import { duaItems } from '@/data/duas';
import { getStepsForJourney } from '@/data/rituals';
import {
  ENTER_MASJID_DUA_AR,
  TALBIYAH_AR,
  TRAVEL_DUA_AR,
} from '@/data/rituals/shared';
import { getRitualProgress } from '@/services/rituals/progress';
import {
  buildPrayerSchedule,
  MAKKAH_COORDS,
} from '@/services/prayer';
import { getUserProfile } from '@/services/user/profile';
import { RitualJourneyId } from '@/types';

export type AssistantMessageRole = 'user' | 'assistant' | 'system';

export type AssistantMessage = {
  id: string;
  role: AssistantMessageRole;
  contentAr: string;
  createdAt: string;
};

export type AssistantRequest = {
  messages: AssistantMessage[];
  journeyContext?: string;
};

export type AssistantResponse = {
  message: AssistantMessage;
  disclaimerAr: string;
};

export interface AiProvider {
  send(request: AssistantRequest): Promise<AssistantResponse>;
}

export const AI_DISCLAIMER_AR =
  'هذا المساعد للتوجيه العملي من محتوى التطبيق، وليس فتوى. للاستفتاء راجع أهل العلم الموثوقين.';

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\u0600-\u06FFa-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function includesAny(q: string, keys: string[]): boolean {
  return keys.some((key) => q.includes(normalize(key)));
}

function wrap(text: string): AssistantResponse {
  return {
    message: {
      id: `assistant_${Date.now()}`,
      role: 'assistant',
      contentAr: text,
      createdAt: new Date().toISOString(),
    },
    disclaimerAr: AI_DISCLAIMER_AR,
  };
}

async function nextStepReply(): Promise<string> {
  const profile = await getUserProfile();
  const journeyId: RitualJourneyId =
    profile.journeyType === 'hajj' ? 'hajj' : 'umrah';
  const steps = getStepsForJourney(journeyId);
  const progress = await getRitualProgress(journeyId);
  const next = steps.find((s) => !progress.completedStepIds.includes(s.id));
  const label = journeyId === 'hajj' ? 'الحج' : 'العمرة';
  if (!next) {
    return `أكملت مراحل ${label} المحفوظة على جهازك. يمكنك مراجعة المناسك أو فتح دليل الزيارة.`;
  }
  const actions = next.actionsAr.slice(0, 3).map((a) => `• ${a}`).join('\n');
  return `خطوتك التالية في ${label}: ${next.titleAr}.\n${next.summaryAr}\n${actions}\nافتح «مناسكي» للمتابعة.`;
}

function prayerReply(): string {
  const built = buildPrayerSchedule({
    latitude: MAKKAH_COORDS.latitude,
    longitude: MAKKAH_COORDS.longitude,
    cityLabelAr: MAKKAH_COORDS.nameAr,
    timeZone: 'Asia/Riyadh',
  });
  const next = built.schedule.nextPrayer;
  const times = built.schedule.times
    .map((p) => `${p.nameAr} ${p.time}`)
    .join(' · ');
  if (!next) {
    return `مواقيت اليوم في مكة (أم القرى):\n${times}\nللتفاصيل افتح تبويب صلاتي.`;
  }
  return `الصلاة القادمة: ${next.nameAr} ${next.time} — ${built.schedule.countdownLabelAr}.\n${times}\nالمواقيت تتغيّر حسب موقعك من شاشة صلاتي.`;
}

function duaReply(q: string): string | null {
  if (includesAny(q, ['تلبيه', 'لبيك'])) {
    return `التلبية:\n${TALBIYAH_AR}\nالمصدر: الصحيحان. تجدها في أدعية المناسك.`;
  }
  if (includesAny(q, ['سفر', 'طائره', 'سياره'])) {
    return `من دعاء السفر الثابت:\n${TRAVEL_DUA_AR}\nالمصدر: صحيح مسلم.`;
  }
  if (includesAny(q, ['دخول المسجد', 'افتح لي ابواب'])) {
    return `دعاء دخول المسجد:\n${ENTER_MASJID_DUA_AR}`;
  }
  const hit = duaItems.find((item) => {
    if (item.contentStatus !== 'verified') return false;
    const blob = normalize(`${item.titleAr} ${item.occasionAr ?? ''} ${item.textAr}`);
    return blob.split(' ').some((w) => w.length > 3 && q.includes(w));
  });
  if (hit) {
    return `${hit.titleAr}:\n${hit.textAr}\n${hit.sourceAr ?? ''}\nالمزيد في تبويب أذكاري.`;
  }
  return null;
}

function ritualReply(q: string): string | null {
  const journeys: RitualJourneyId[] = ['umrah', 'hajj', 'ziyarah'];
  for (const id of journeys) {
    const step = getStepsForJourney(id).find((s) => {
      const blob = normalize(`${s.titleAr} ${s.summaryAr} ${s.actionsAr.join(' ')}`);
      return includesAny(q, [s.titleAr]) || blob.split(' ').some((w) => w.length > 4 && q.includes(w));
    });
    if (step) {
      const actions = step.actionsAr.slice(0, 4).map((a) => `• ${a}`).join('\n');
      return `${step.titleAr}:\n${step.summaryAr}\n${actions}${
        step.dhikrOrDuaAr ? `\n\n${step.dhikrOrDuaAr}` : ''
      }`;
    }
  }
  return null;
}

export class LocalCompanionProvider implements AiProvider {
  async send(request: AssistantRequest): Promise<AssistantResponse> {
    const lastUser = [...request.messages].reverse().find((m) => m.role === 'user');
    if (!lastUser) {
      return wrap('مرحبًا، أنا رفيقك في عرفات. اسأل عن العمرة أو الحج أو الصلاة أو الأذكار.');
    }

    const q = normalize(lastUser.contentAr);

    if (includesAny(q, ['خطوه التاليه', 'ماذا افعل', 'الخطوه القادمه', 'التالي', 'وين وصلت'])) {
      return wrap(await nextStepReply());
    }
    if (includesAny(q, ['صلاه', 'صلاة', 'فجر', 'ظهر', 'عصر', 'مغرب', 'عشاء', 'اذان', 'مواقيت'])) {
      return wrap(prayerReply());
    }
    if (includesAny(q, ['خريطه', 'جمرات', 'الحرم', 'الكعبه', 'عرفات', 'مزدلفه', 'منى', 'موقعي'])) {
      return wrap(
        'الخريطة في تبويب «موقعي»: مكة والمشاعر والمدينة على خريطة مفتوحة، مع فلترة المعالم. اطلب موقعك من هناك إن أذنت.'
      );
    }

    const dua = duaReply(q);
    if (dua) return wrap(dua);

    const ritual = ritualReply(q);
    if (ritual) return wrap(ritual);

    if (includesAny(q, ['عمره'])) {
      return wrap(await nextStepReply());
    }
    if (includesAny(q, ['حج'])) {
      const steps = getStepsForJourney('hajj');
      const first = steps[0];
      return wrap(
        first
          ? `دليل الحج في المناسك يبدأ بـ: ${first.titleAr}. ${first.summaryAr}`
          : 'افتح تبويب مناسكي ثم الحج.'
      );
    }
    if (includesAny(q, ['زياره', 'نبوي', 'مدينه'])) {
      return wrap(
        'زيارة المسجد النبوي سنة مستقلة وليست من أركان الحج أو العمرة. دليل الزيارة مرتّب في مناسكي.'
      );
    }

    return wrap(
      'يمكنني إرشادك من محتوى التطبيق: المناسك، الأذكار، مواقيت الصلاة، والخريطة. جرّب مثلًا: «ما الخطوة التالية؟» أو «دعاء الطواف» أو «الصلاة القادمة».'
    );
  }
}

export const aiProvider: AiProvider = new LocalCompanionProvider();
