import { useCallback, useEffect, useState } from 'react';

import { SavedPlacesService } from '@/services/maps/SavedPlacesService';

export function useSavedPlaces() {
  const [ids, setIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    const next = await SavedPlacesService.getIds();
    setIds(next);
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const toggle = useCallback(async (placeId: string) => {
    const saved = await SavedPlacesService.toggle(placeId);
    setIds(await SavedPlacesService.getIds());
    return saved;
  }, []);

  const isSaved = useCallback((placeId: string) => ids.includes(placeId), [ids]);

  return { ids, loading, reload, toggle, isSaved };
}
