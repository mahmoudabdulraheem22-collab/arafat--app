/**
 * فهرس معرفة محلي للمساعد: المناسك، الأذكار، الخريطة، دليل المعتمر، والأسئلة الشائعة.
 */

import { duaItems } from '@/data/duas';
import { companionFaq, umrahDalilFaq } from '@/data/guides';
import { MAP_PLACES } from '@/data/maps';
import { getStepsForJourney } from '@/data/rituals';
import { RitualJourneyId } from '@/types';

export type KnowledgeChunk = {
  id: string;
  titleAr: string;
  bodyAr: string;
  tokens: string[];
};

export function normalizeAr(text: string): string {
  return text
    .toLowerCase()
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\u0600-\u06FFa-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): string[] {
  return normalizeAr(text)
    .split(' ')
    .filter((w) => w.length > 2);
}

function chunk(id: string, titleAr: string, bodyAr: string): KnowledgeChunk {
  return {
    id,
    titleAr,
    bodyAr,
    tokens: tokenize(`${titleAr} ${bodyAr}`),
  };
}

let cached: KnowledgeChunk[] | null = null;
let byId: Map<string, KnowledgeChunk> | null = null;

export function getKnowledgeChunks(): KnowledgeChunk[] {
  if (cached) return cached;

  const items: KnowledgeChunk[] = [];
  const journeys: RitualJourneyId[] = ['umrah', 'hajj', 'ziyarah'];

  for (const journeyId of journeys) {
    for (const step of getStepsForJourney(journeyId)) {
      items.push(
        chunk(
          `ritual:${step.id}`,
          step.titleAr,
          [
            step.summaryAr,
            step.detailedAr,
            step.actionsAr.join(' '),
            step.dhikrOrDuaAr ?? '',
            step.warningsAr.join(' '),
            step.fiqhNoteAr ?? '',
            step.locationAr ?? '',
            step.timingAr ?? '',
          ].join('\n')
        )
      );
    }
  }

  for (const dua of duaItems) {
    if (dua.contentStatus !== 'verified') continue;
    items.push(
      chunk(
        `dua:${dua.id}`,
        dua.titleAr,
        [dua.occasionAr ?? '', dua.textAr, dua.sourceAr ?? '', dua.repetitionNoteAr ?? ''].join('\n')
      )
    );
  }

  for (const place of MAP_PLACES) {
    items.push(
      chunk(
        `map:${place.id}`,
        place.nameAr,
        [place.aliases.join(' '), place.descriptionAr, place.shortDescriptionAr ?? ''].join('\n')
      )
    );
  }

  for (const faq of [...umrahDalilFaq, ...companionFaq]) {
    items.push(
      chunk(`faq:${faq.id}`, faq.titleAr, `${faq.questionKeys.join(' ')} ${faq.answerAr}`)
    );
  }

  cached = items;
  byId = new Map(items.map((item) => [item.id, item]));
  return items;
}

export function getChunkById(id: string): KnowledgeChunk | null {
  getKnowledgeChunks();
  return byId?.get(id) ?? null;
}

/** يجمع إجابات مرتبطة بقوالب الأسئلة الجاهزة دون اختراع محتوى. */
export function answerFromKnowledgeIds(ids: string[]): string | null {
  const parts: string[] = [];
  const seen = new Set<string>();
  for (const id of ids) {
    const item = getChunkById(id);
    if (!item || seen.has(item.id)) continue;
    seen.add(item.id);
    if (id.startsWith('faq:')) {
      const faqId = id.slice(4);
      const faq = [...umrahDalilFaq, ...companionFaq].find((f) => f.id === faqId);
      if (faq) {
        parts.push(`${faq.titleAr}:\n${faq.answerAr.trim()}`);
        continue;
      }
    }
    parts.push(`${item.titleAr}:\n${item.bodyAr.trim()}`);
  }
  if (!parts.length) return null;
  return parts.join('\n\n');
}

export function scoreChunk(queryTokens: string[], chunkItem: KnowledgeChunk): number {
  if (!queryTokens.length) return 0;
  let score = 0;
  const titleTokens = tokenize(chunkItem.titleAr);
  const titleNorm = normalizeAr(chunkItem.titleAr);
  const queryNorm = queryTokens.join(' ');
  for (const token of queryTokens) {
    if (titleTokens.includes(token)) score += 6;
    if (chunkItem.tokens.includes(token)) score += 2;
  }
  if (titleNorm && (queryNorm.includes(titleNorm) || titleNorm.includes(queryNorm))) {
    score += 12;
  }
  return score;
}

export function retrieveChunks(queryAr: string, limit = 4): KnowledgeChunk[] {
  const queryTokens = tokenize(queryAr);
  if (!queryTokens.length) return [];
  return getKnowledgeChunks()
    .map((item) => ({ item, score: scoreChunk(queryTokens, item) }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((row) => row.item);
}

/** مطابقة مباشرة لعنوان سؤال شائع أو مفاتيحه. */
export function findFaqDirect(queryAr: string): string | null {
  const q = normalizeAr(queryAr);
  if (!q) return null;
  const all = [...umrahDalilFaq, ...companionFaq];
  for (const faq of all) {
    if (normalizeAr(faq.titleAr) === q) {
      return `${faq.titleAr}:\n${faq.answerAr.trim()}`;
    }
  }
  for (const faq of all) {
    if (faq.questionKeys.some((key) => q.includes(normalizeAr(key)))) {
      return `${faq.titleAr}:\n${faq.answerAr.trim()}`;
    }
  }
  return null;
}
