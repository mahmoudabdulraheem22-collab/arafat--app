import { useCallback, useMemo, useState } from 'react';

import { PlacesRepository } from '@/services/maps/PlacesRepository';
import { MapJourneyRegion, MapPlace, PlaceSearchMatch } from '@/types/maps';

export type MapPlacesFilterState = {
  region: MapJourneyRegion;
  query: string;
};

export function useMapPlaces(initial?: Partial<MapPlacesFilterState>) {
  const [region, setRegion] = useState<MapJourneyRegion>(initial?.region ?? 'umrah');
  const [query, setQuery] = useState(initial?.query ?? '');

  const places: MapPlace[] = useMemo(() => {
    return PlacesRepository.filter({
      region,
      verifiedOnly: true,
    });
  }, [region]);

  const searchMatches: PlaceSearchMatch[] = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    // Search across all verified places so users find Mina/Quba from any tab
    return PlacesRepository.search(q, { region: 'all' });
  }, [query]);

  const clearQuery = useCallback(() => setQuery(''), []);

  return {
    region,
    setRegion,
    query,
    setQuery,
    clearQuery,
    places,
    searchMatches,
  };
}
