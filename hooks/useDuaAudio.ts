import { useCallback, useEffect, useState } from 'react';
import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from 'expo-audio';

import { DuaItem } from '@/types/dua';
import {
  downloadDuaAudio,
  getDownloadedAudio,
  resolvePlaybackUri,
} from '@/services/duas/audioDownloads';

export type PlaybackSpeed = 0.75 | 1 | 1.25 | 1.5;

const SPEEDS: PlaybackSpeed[] = [0.75, 1, 1.25, 1.5];

export function useDuaAudio(item: DuaItem | null) {
  const player = useAudioPlayer();
  const status = useAudioPlayerStatus(player);

  const [isLoading, setIsLoading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [errorAr, setErrorAr] = useState<string | null>(null);
  const [loadedUri, setLoadedUri] = useState<string | null>(null);

  const isPlaying = status.playing;

  // Reset playback whenever the selected dua changes.
  useEffect(() => {
    let active = true;
    setErrorAr(null);
    setLoadedUri(null);
    try {
      player.pause();
    } catch {
      // player may not have a source yet
    }

    (async () => {
      if (!item) {
        setIsDownloaded(false);
        return;
      }
      const record = await getDownloadedAudio(item.id);
      if (active) setIsDownloaded(!!record);
    })();

    return () => {
      active = false;
    };
  }, [item?.id, player]);

  const playPause = useCallback(async () => {
    if (!item) return;
    setErrorAr(null);

    try {
      if (loadedUri) {
        if (status.playing) {
          player.pause();
        } else {
          player.setPlaybackRate(speed);
          player.play();
        }
        return;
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
      await setAudioModeAsync({
        playsInSilentMode: true,
        shouldPlayInBackground: false,
      });

      player.replace({ uri });
      player.setPlaybackRate(speed);
      player.play();
      setLoadedUri(uri);
    } catch {
      setErrorAr('تعذّر تشغيل الصوت. تحقق من الاتصال أو حاوِل بعد التحميل.');
    } finally {
      setIsLoading(false);
    }
  }, [item, loadedUri, player, speed, status.playing]);

  const cycleSpeed = useCallback(() => {
    const currentIndex = SPEEDS.indexOf(speed);
    const next = SPEEDS[(currentIndex + 1) % SPEEDS.length];
    setSpeed(next);
    if (loadedUri) {
      try {
        player.setPlaybackRate(next);
      } catch {
        // ignore — rate applies on next play
      }
    }
  }, [loadedUri, player, speed]);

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
          'لا يمكن التحميل الآن: الصوت المرخّص غير مُدرج بعد. سيُفعَّل عند توفر تسجيل بشري مرخّص.'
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
