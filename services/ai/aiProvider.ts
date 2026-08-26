/**
 * مساعد عرفات — رفيق محلي يجيب من دليل المعتمر ومحتوى التطبيق.
 * لا أسرار ولا خادم خارجي.
 */

import { AI_DISCLAIMER_AR } from '@/constants/ai';
import { findTemplateByQuestion } from '@/data/guides';
import { getStepsForJourney } from '@/data/rituals';
import {
  ENTER_MASJID_DUA_AR,
  TALBIYAH_AR,
  TRAVEL_DUA_AR,
} from '@/data/rituals/shared';
import {
  answerFromKnowledgeIds,
  findFaqDirect,
  normalizeAr,
  retrieveChunks,
} from '@/services/ai/knowledge';
import { getRitualProgress } from '@/services/rituals/progress';
import { buildPrayerSchedule, MAKKAH_COORDS } from '@/services/prayer';
import { getUserProfile } from '@/services/user/profile';
import { RitualJourneyId } from '@/types';

export { AI_DISCLAIMER_AR };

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

function includesAny(q: string, keys: string[]): boolean {
  return keys.some((key) => q.includes(normalizeAr(key)));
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
  const actions = next.actionsAr.slice(0, 4).map((a) => `• ${a}`).join('\n');
  return `خطوتك التالية في ${label}: ${next.titleAr}.\n${next.summaryAr}\n${actions}\nالتفاصيل في «مناسكي».`;
}

function prayerReply(): string {
  const built = buildPrayerSchedule({
    latitude: MAKKAH_COORDS.latitude,
    longitude: MAKKAH_COORDS.longitude,
    cityLabelAr: MAKKAH_COORDS.nameAr,
    timeZone: 'Asia/Riyadh',
  });
  const next = built.schedule.nextPrayer;
  const times = built.schedule.times.map((p) => `${p.nameAr} ${p.time}`).join(' · ');
  if (!next) {
    return `مواقيت اليوم في مكة (أم القرى):\n${times}\nافتح تبويب صلاتي لموقعك.`;
  }
  return `الصلاة القادمة: ${next.nameAr} ${next.time} — ${built.schedule.countdownLabelAr}.\n${times}\nالمواقيت تتغيّر حسب موقعك من شاشة صلاتي.`;
}

function greetingReply(): string {
  return 'وعليكم السلام ورحمة الله. أنا عرفات، رفيقك في العمرة والحج. اختر قالبًا جاهزًا أو اسأل عن الإحرام، المواقيت، الطواف، السعي، الصلاة، أو أي موضع في رحلتك.';
}

function formatRetrieval(hits: ReturnType<typeof retrieveChunks>): string | null {
  if (!hits.length) return null;
  const top = hits[0];
  if (top.id.startsWith('faq:')) {
    const direct = findFaqDirect(top.titleAr);
    if (direct) {
      const more = hits.slice(1, 3);
      if (more.length) {
        return `${direct}\n\nمواضع ذات صلة: ${more.map((h) => h.titleAr).join(' · ')}`;
      }
      return direct;
    }
  }
  let text = `${top.titleAr}:\n${top.bodyAr.trim()}`;
  const more = hits.slice(1, 3);
  if (more.length) {
    text += `\n\nمواضع ذات صلة: ${more.map((h) => h.titleAr).join(' · ')}`;
  }
  return text;
}

export class LocalCompanionProvider implements AiProvider {
  async send(request: AssistantRequest): Promise<AssistantResponse> {
    const lastUser = [...request.messages].reverse().find((m) => m.role === 'user');
    if (!lastUser) {
      return wrap(greetingReply());
    }

    const prior = request.messages
      .filter((m) => m.id !== lastUser.id)
      .slice(-4)
      .map((m) => m.contentAr)
      .join(' ');
    const q = normalizeAr(`${prior} ${lastUser.contentAr}`);
    const raw = lastUser.contentAr.trim();

    // قوالب جاهزة → إجابات مربوطة بمحتوى محلي
    const template = findTemplateByQuestion(raw);
    if (template) {
      const fromIds = answerFromKnowledgeIds(template.knowledgeIds);
      if (fromIds) return wrap(fromIds);
    }

    if (includesAny(q, ['السلام', 'مرحبا', 'اهلا', 'كيف حالك', 'صباح', 'مساء الخير'])) {
      return wrap(greetingReply());
    }
    if (includesAny(q, ['شكر', 'جزاك', 'بارك الله'])) {
      return wrap('وإياك، بارك الله فيك. إن احتجت الخطوة التالية أو دعاءً فاسمعه.');
    }
    if (includesAny(q, ['من انت', 'من انتم', 'عرفات من', 'ما اسمك'])) {
      return wrap(
        'أنا مساعد عرفات داخل التطبيق. أجيب من دليل المعتمر لطلال العقيل ومن مناسك وأذكار وخريطة محفوظة على جهازك. لست مفتياً.'
      );
    }
    if (includesAny(q, ['خطوه التاليه', 'الخطوه القادمه', 'وين وصلت', 'تقدم المناسك'])) {
      return wrap(await nextStepReply());
    }
    if (includesAny(q, ['صلاه', 'فجر', 'ظهر', 'عصر', 'مغرب', 'عشاء', 'اذان', 'مواقيت الصلاه'])) {
      return wrap(prayerReply());
    }
    if (includesAny(q, ['تلبيه', 'لبيك']) && !includesAny(q, ['ميقات', 'مواقيت'])) {
      return wrap(
        `التلبية من الإحرام حتى بداية الطواف في العمرة:\n${TALBIYAH_AR}\nالمصدر: الصحيحان، ودليل المعتمر.`
      );
    }
    if (includesAny(q, ['سفر', 'طائره', 'سياره']) && !includesAny(q, ['محرم', 'احرام'])) {
      return wrap(`من دعاء السفر الثابت:\n${TRAVEL_DUA_AR}\nالمصدر: صحيح مسلم.`);
    }
    if (includesAny(q, ['دخول المسجد', 'افتح لي ابواب'])) {
      return wrap(`دعاء دخول المسجد الحرام كما في الدليل:\n${ENTER_MASJID_DUA_AR}`);
    }

    const faqHit = findFaqDirect(raw);
    if (faqHit) return wrap(faqHit);

    const knowledge = formatRetrieval(retrieveChunks(raw, 4))
      ?? formatRetrieval(retrieveChunks(`${prior} ${raw}`, 4));

    if (knowledge) return wrap(knowledge);

    return wrap(
      `سمعت سؤالك: «${raw}».\n` +
        `أجيب من دليل المعتمر والأسئلة الشائعة ومناسك التطبيق: الإحرام والمواقيت، محظورات الإحرام، الطواف والسعي، والحلق أو التقصير، مع الصلاة والخريطة.\n` +
        `جرّب القوالب الجاهزة أو أعد الصياغة — مثل: «ما محظورات الإحرام؟» أو «كيف أسعى؟» أو «أين ميقات أهل نجد؟».`
    );
  }
}

export const aiProvider: AiProvider = new LocalCompanionProvider();
