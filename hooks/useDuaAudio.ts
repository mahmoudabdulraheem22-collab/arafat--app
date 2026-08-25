import { useCallback, useEffect, useRef, useState } from 'react';
import { Audio, AVPlaybackStatus } from 'expo-av';

import { DuaItem } from '@/types/dua';
import {
  downloadDuaAudio,
  getDownloadedAudio,
  resolvePlaybackUri,
} from '@/services/duas/audioDownloads';

export type PlaybackSpeed = 0.75 | 1 | 1.25 | 1.5;

const SPEEDS: PlaybackSpeed[] = [0.75, 1, 1.25, 1.5];

export function useDuaAudio(item: DuaItem | null) {
  const soundRef = useRef<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [errorAr, setErrorAr] = useState<string | null>(null);

  const unload = useCallback(async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.unloadAsync();
      } catch {
        // ignore
      }
      soundRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      await unload();
      setErrorAr(null);
      if (!item) {
        setIsDownloaded(false);
        return;
      }
      const record = await getDownloadedAudio(item.id);
      if (active) setIsDownloaded(!!record);
    })();
    return () => {
      active = false;
      void unload();
    };
  }, [item?.id, unload]);

  const onStatus = useCallback((status: AVPlaybackStatus) => {
    if (!status.isLoaded) {
      if (status.error) {
        setErrorAr('تعذّر تشغيل الصوت.');
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying(status.isPlaying);
    if (status.didJustFinish) {
      setIsPlaying(false);
    }
  }, []);

  const playPause = useCallback(async () => {
    if (!item) return;
    setErrorAr(null);

    try {
      if (soundRef.current) {
        const status = await soundRef.current.getStatusAsync();
        if (status.isLoaded && status.isPlaying) {
          await soundRef.current.pauseAsync();
          return;
        }
        if (status.isLoaded) {
          await soundRef.current.setRateAsync(speed, true);
          await soundRef.current.playAsync();
          return;
        }
      }

      const uri = await resolvePlaybackUri(item);
      if (!uri) {
        setErrorAr(
          item.audio.licenseStatus !== 'confirmed'
            ? 'الصوت المرخّص غير متوفر بعد. النص متاح للقراءة دون اتصال.'
            : 'لا يوجد رابط صوت لهذا العنصر بعد.'
        );
        return;
      }

      setIsLoading(true);
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
      });

      const { sound } = await Audio.Sound.createAsync(
        { uri },
        { shouldPlay: true, rate: speed, shouldCorrectPitch: true },
        onStatus
      );
      soundRef.current = sound;
    } catch {
      setErrorAr('تعذّر تشغيل الصوت. تحقق من الاتصال أو حاوِل بعد التحميل.');
    } finally {
      setIsLoading(false);
    }
  }, [item, onStatus, speed]);

  const cycleSpeed = useCallback(async () => {
    const currentIndex = SPEEDS.indexOf(speed);
    const next = SPEEDS[(currentIndex + 1) % SPEEDS.length];
    setSpeed(next);
    if (soundRef.current) {
      const status = await soundRef.current.getStatusAsync();
      if (status.isLoaded) {
        await soundRef.current.setRateAsync(next, true);
      }
    }
  }, [speed]);

  const download = useCallback(async () => {
    if (!item) return;
    setErrorAr(null);
    setIsDownloading(true);
    try {
      await downloadDuaAudio(item);
      setIsDownloaded(true);
    } catch (e) {
      const code = e instanceof Error ? e.message : '';
      if (code === 'AUDIO_URL_MISSING' || code === 'AUDIO_LICENSE_PENDING') {
        setErrorAr(
          'لا يمكن التحميل الآن: الصوت المرخّص غير مُدرج بعد. سيُفعَّل عند توفر تسجيل بشري مرخّص.'
        );
      } else {
        setErrorAr('فشل التحميل. تحقق من الاتصال وحاول مرة أخرى.');
      }
    } finally {
      setIsDownloading(false);
    }
  }, [item]);

  return {
    isPlaying,
    isLoading,
    isDownloaded,
    isDownloading,
    speed,
    errorAr,
    playPause,
    cycleSpeed,
    download,
    speeds: SPEEDS,
  };
}
