import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';

import { getUserProfile, saveUserProfile, updateUserProfile, UserProfilePatch } from '@/services/user/profile';
import { UserProfile } from '@/types';

export function useAppProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const next = await getUserProfile();
    setProfile(next);
    setLoading(false);
    return next;
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh])
  );

  const update = useCallback(
    async (patch: UserProfilePatch) => {
      const next = await updateUserProfile(patch);
      setProfile(next);
      return next;
    },
    []
  );

  const save = useCallback(async (next: UserProfile) => {
    const saved = await saveUserProfile(next);
    setProfile(saved);
    return saved;
  }, []);

  return { profile, loading, refresh, update, save };
}
