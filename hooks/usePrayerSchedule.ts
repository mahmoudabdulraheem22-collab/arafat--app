import { useCallback, useEffect, useMemo, useState } from 'react';
import * as Location from 'expo-location';

import { LocationService } from '@/services/maps/LocationService';
import {
  buildPrayerSchedule,
  formatGregorianAr,
  formatHijriAr,
  progressToNext,
  resolveTimeZone,
  MADINAH_COORDS,
  MAKKAH_COORDS,
  METHOD_NOTE_AR,
  type PrayerLocationPreset,
} from '@/services/prayer';
import { PrayerSchedule } from '@/types';

const NEAR_CITY_METERS = 40000;

type LocationSnapshot = {
  latitude: number;
  longitude: number;
  cityLabelAr: string;
  usingGps: boolean;
  timeZone: string;
};

const MAKKAH_SNAPSHOT: LocationSnapshot = {
  latitude: MAKKAH_COORDS.latitude,
  longitude: MAKKAH_COORDS.longitude,
  cityLabelAr: MAKKAH_COORDS.nameAr,
  usingGps: false,
  timeZone: 'Asia/Riyadh',
};

async function labelForCoords(latitude: number, longitude: number): Promise<string> {
  const here = { latitude, longitude };
  const toMakkah = LocationService.distanceMeters(here, {
    latitude: MAKKAH_COORDS.latitude,
    longitude: MAKKAH_COORDS.longitude,
  });
  if (toMakkah != null && toMakkah < NEAR_CITY_METERS) return MAKKAH_COORDS.nameAr;

  const toMadinah = LocationService.distanceMeters(here, {
    latitude: MADINAH_COORDS.latitude,
    longitude: MADINAH_COORDS.longitude,
  });
  if (toMadinah != null && toMadinah < NEAR_CITY_METERS) return MADINAH_COORDS.nameAr;

  try {
    const places = await Location.reverseGeocodeAsync({ latitude, longitude });
    const place = places[0];
    const city = place?.city || place?.subregion || place?.region;
    if (city) return city;
  } catch {
    // Reverse geocode is optional.
  }
  return 'موقعك الحالي';
}

function snapshotForPreset(preset: Exclude<PrayerLocationPreset, 'gps'>): LocationSnapshot {
  const city = preset === 'madinah' ? MADINAH_COORDS : MAKKAH_COORDS;
  return {
    latitude: city.latitude,
    longitude: city.longitude,
    cityLabelAr: city.nameAr,
    usingGps: false,
    timeZone: 'Asia/Riyadh',
  };
}

export function usePrayerSchedule() {
  const [preset, setPreset] = useState<PrayerLocationPreset>('makkah');
  const [now, setNow] = useState(() => new Date());
  const [location, setLocation] = useState<LocationSnapshot>(MAKKAH_SNAPSHOT);
  const [isLoadingGps, setIsLoadingGps] = useState(false);
  const [messageAr, setMessageAr] = useState<string | null>(null);

  const applySnapshot = useCallback((next: LocationSnapshot) => {
    setLocation(next);
  }, []);

  const applyGps = useCallback(async () => {
    setIsLoadingGps(true);
    const result = await LocationService.requestForeground();
    if (result.status !== 'granted') {
      setIsLoadingGps(false);
      setMessageAr(
        result.status === 'denied' || result.status === 'unavailable' || result.status === 'error'
          ? result.messageAr
          : 'تعذّر تحديد الموقع. تُعرض مواقيت مكة المكرمة.'
      );
      setPreset('makkah');
      applySnapshot(snapshotForPreset('makkah'));
      return false;
    }

    const cityLabelAr = await labelForCoords(result.coords.latitude, result.coords.longitude);
    const timeZone = resolveTimeZone(result.coords.latitude, result.coords.longitude, true);
    applySnapshot({
      latitude: result.coords.latitude,
      longitude: result.coords.longitude,
      cityLabelAr,
      usingGps: true,
      timeZone,
    });
    setPreset('gps');
    setMessageAr(null);
    setIsLoadingGps(false);
    return true;
  }, [applySnapshot]);

  const selectPreset = useCallback(
    async (next: PrayerLocationPreset) => {
      if (next === 'gps') {
        await applyGps();
        return;
      }
      setPreset(next);
      setMessageAr(null);
      applySnapshot(snapshotForPreset(next));
    },
    [applyGps, applySnapshot]
  );

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const status = await LocationService.getPermissionStatus();
      if (cancelled || status !== Location.PermissionStatus.GRANTED) return;
      const result = await LocationService.getCurrentPosition();
      if (cancelled || result.status !== 'granted') return;
      const cityLabelAr = await labelForCoords(result.coords.latitude, result.coords.longitude);
      if (cancelled) return;
      applySnapshot({
        latitude: result.coords.latitude,
        longitude: result.coords.longitude,
        cityLabelAr,
        usingGps: true,
        timeZone: resolveTimeZone(result.coords.latitude, result.coords.longitude, true),
      });
      setPreset('gps');
    })();
    return () => {
      cancelled = true;
    };
  }, [applySnapshot]);

  const built = useMemo(
    () =>
      buildPrayerSchedule({
        now,
        latitude: location.latitude,
        longitude: location.longitude,
        cityLabelAr: location.cityLabelAr,
        timeZone: location.timeZone,
      }),
    [location, now]
  );

  const schedule: PrayerSchedule = built.schedule;
  const progress = progressToNext(now, built.previousAt, built.nextAt);

  return {
    schedule,
    preset,
    selectPreset,
    isLoadingGps,
    isUsingGps: location.usingGps,
    messageAr,
    methodNoteAr: METHOD_NOTE_AR,
    gregorianLabelAr: formatGregorianAr(now, location.timeZone),
    hijriLabelAr: formatHijriAr(now, location.timeZone),
    progress,
    refresh: applyGps,
  };
}
