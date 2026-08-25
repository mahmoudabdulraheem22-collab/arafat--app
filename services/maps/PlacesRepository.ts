import {
  getAllMapPlaces,
  getNeedsReviewMapPlaces,
  getVerifiedMapPlaces,
} from '@/data/maps/index';
import {
  MapJourneyRegion,
  MapPlace,
  PlaceCategory,
  PlaceSearchMatch,
} from '@/types/maps';

function normalize(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

function scorePlace(place: MapPlace, query: string): number {
  const q = normalize(query);
  if (!q) return 0;

  const fields = [
    place.nameAr,
    place.nameEn ?? '',
    place.descriptionAr,
    ...place.aliases,
  ].map(normalize);

  let best = 0;
  for (const field of fields) {
    if (field === q) best = Math.max(best, 100);
    else if (field.startsWith(q)) best = Math.max(best, 80);
    else if (field.includes(q)) best = Math.max(best, 60);
  }
  return best;
}

export const PlacesRepository = {
  getAll(): MapPlace[] {
    return getAllMapPlaces();
  },

  getVerified(): MapPlace[] {
    return getVerifiedMapPlaces();
  },

  getNeedsVerification(): MapPlace[] {
    return getNeedsReviewMapPlaces();
  },

  getById(id: string): MapPlace | undefined {
    return getAllMapPlaces().find((p) => p.id === id);
  },

  getByRitualStepId(stepId: string): MapPlace | undefined {
    return getVerifiedMapPlaces().find((p) => p.relatedRitualStepIds.includes(stepId));
  },

  filter(options: {
    region?: MapJourneyRegion | 'all';
    categories?: PlaceCategory[];
    verifiedOnly?: boolean;
  }): MapPlace[] {
    const verifiedOnly = options.verifiedOnly !== false;
    let places = verifiedOnly ? getVerifiedMapPlaces() : getAllMapPlaces();

    if (options.region && options.region !== 'all') {
      places = places.filter((p) => p.journeys.includes(options.region as MapJourneyRegion));
    }

    if (options.categories && options.categories.length > 0) {
      const set = new Set(options.categories);
      places = places.filter((p) => set.has(p.category));
    }

    return places;
  },

  search(query: string, options?: { region?: MapJourneyRegion | 'all' }): PlaceSearchMatch[] {
    const base = this.filter({ region: options?.region ?? 'all', verifiedOnly: true });
    const q = query.trim();
    if (!q) {
      return base.map((place) => ({ place, score: 0 }));
    }

    return base
      .map((place) => ({ place, score: scorePlace(place, q) }))
      .filter((m) => m.score > 0)
      .sort((a, b) => b.score - a.score);
  },

  countVerifiedByRegion(region: MapJourneyRegion): number {
    return getVerifiedMapPlaces().filter((p) => p.journeys.includes(region)).length;
  },
};
