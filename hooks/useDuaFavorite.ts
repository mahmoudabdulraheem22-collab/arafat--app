import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';

import { isFavorite, toggleFavorite } from '@/services/duas/favorites';

export function useDuaFavorite(itemId: string) {
  const [favorited, setFavorited] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      void isFavorite(itemId).then((value) => {
        if (active) setFavorited(value);
      });
      return () => {
        active = false;
      };
    }, [itemId])
  );

  const toggle = useCallback(async () => {
    const next = await toggleFavorite(itemId);
    setFavorited(next);
    return next;
  }, [itemId]);

  return { favorited, toggle };
}
