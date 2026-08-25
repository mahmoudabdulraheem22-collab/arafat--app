import {
  CalculationMethod,
  Coordinates,
  PrayerTimes as AdhanPrayerTimes,
} from 'adhan';

import { FALLBACK_PRAYER_CITY } from '@/constants/app';
import { PrayerName, PrayerSchedule, PrayerTime } from '@/types';

export const PRAYER_LABELS_AR: Record<PrayerName, string> = {
  fajr: 'الفجر',
  dhuhr: 'الظهر',
  asr: 'العصر',
  maghrib: 'المغرب',
  isha: 'العشاء',
};

export const METHOD_NOTE_AR =
  'المواقيت تقريبية بطريقة أم القرى، وليست بديلاً عن أذان المسجد.';

export const MAKKAH_COORDS = {
  latitude: FALLBACK_PRAYER_CITY.makkah.lat,
  longitude: FALLBACK_PRAYER_CITY.makkah.lng,
  nameAr: FALLBACK_PRAYER_CITY.makkah.nameAr,
} as const;

export const MADINAH_COORDS = {
  latitude: FALLBACK_PRAYER_CITY.madinah.lat,
  longitude: FALLBACK_PRAYER_CITY.madinah.lng,
  nameAr: FALLBACK_PRAYER_CITY.madinah.nameAr,
} as const;

const PRAYER_ORDER: PrayerName[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toArabicDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)]);
}

export type PrayerLocationPreset = 'makkah' | 'madinah' | 'gps';

export type BuiltPrayerSchedule = {
  schedule: PrayerSchedule;
  nextAt: Date | null;
  previousAt: Date | null;
  timeZone: string;
};

function ymdInTimeZone(
  date: Date,
  timeZone: string
): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(date);
  const num = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  return { year: num('year'), month: num('month'), day: num('day') };
}

function calendarDateInTimeZone(now: Date, timeZone: string, dayOffset = 0): Date {
  const { year, month, day } = ymdInTimeZone(now, timeZone);
  return new Date(year, month - 1, day + dayOffset);
}

function formatClock(date: Date, timeZone: string): string {
  const clock = date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone,
  });
  return toArabicDigits(clock);
}

function dualOrPlural(
  n: number,
  one: string,
  two: string,
  few: string,
  many: string
): string {
  if (n === 1) return one;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return `${toArabicDigits(n)} ${few}`;
  return `${toArabicDigits(n)} ${many}`;
}

export function formatCountdownAr(ms: number, opts?: { tomorrow?: boolean }): string {
  if (ms <= 0) return 'حان وقت الصلاة';

  const totalSec = Math.floor(ms / 1000);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const prefix = opts?.tomorrow ? 'غدًا · ' : '';

  if (hours > 0) {
    const hoursPart = dualOrPlural(hours, 'ساعة', 'ساعتين', 'ساعات', 'ساعة');
    if (minutes === 0) return `${prefix}خلال ${hoursPart}`;
    const minutesPart = dualOrPlural(minutes, 'دقيقة', 'دقيقتين', 'دقائق', 'دقيقة');
    return `${prefix}خلال ${hoursPart} و ${minutesPart}`;
  }

  if (minutes > 0) {
    const minutesPart = dualOrPlural(minutes, 'دقيقة', 'دقيقتين', 'دقائق', 'دقيقة');
    return `${prefix}خلال ${minutesPart}`;
  }

  return `${prefix}خلال ${toArabicDigits(seconds)} ثانية`;
}

export function formatGregorianAr(now: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
    calendar: 'gregory',
  }).format(now);
}

export function formatHijriAr(now: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone,
    }).format(now);
  } catch {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone,
      calendar: 'islamic',
    }).format(now);
  }
}

function extractTimes(pt: AdhanPrayerTimes): Record<PrayerName, Date> {
  return {
    fajr: pt.fajr,
    dhuhr: pt.dhuhr,
    asr: pt.asr,
    maghrib: pt.maghrib,
    isha: pt.isha,
  };
}

export function resolveTimeZone(
  latitude: number,
  longitude: number,
  usingGps: boolean
): string {
  const inSaudi = latitude >= 16 && latitude <= 32.5 && longitude >= 34.5 && longitude <= 56;
  if (!usingGps || inSaudi) return 'Asia/Riyadh';
  return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Riyadh';
}

export function buildPrayerSchedule(input: {
  now?: Date;
  latitude: number;
  longitude: number;
  cityLabelAr: string;
  timeZone: string;
}): BuiltPrayerSchedule {
  const now = input.now ?? new Date();
  const coordinates = new Coordinates(input.latitude, input.longitude);
  const params = CalculationMethod.UmmAlQura();
  const today = calendarDateInTimeZone(now, input.timeZone);
  const yesterday = calendarDateInTimeZone(now, input.timeZone, -1);
  const tomorrow = calendarDateInTimeZone(now, input.timeZone, 1);

  const todayTimes = extractTimes(new AdhanPrayerTimes(coordinates, today, params));
  const yesterdayTimes = extractTimes(new AdhanPrayerTimes(coordinates, yesterday, params));
  const tomorrowTimes = extractTimes(new AdhanPrayerTimes(coordinates, tomorrow, params));

  const upcomingToday = PRAYER_ORDER.find(
    (name) => todayTimes[name].getTime() > now.getTime()
  );
  const isTomorrow = upcomingToday == null;
  const nextName: PrayerName = upcomingToday ?? 'fajr';
  const nextAt = isTomorrow ? tomorrowTimes.fajr : todayTimes[nextName];

  const previousName = isTomorrow
    ? 'isha'
    : PRAYER_ORDER[PRAYER_ORDER.indexOf(nextName) - 1];
  const previousAt = previousName ? todayTimes[previousName] : yesterdayTimes.isha;

  const times: PrayerTime[] = PRAYER_ORDER.map((name) => ({
    name,
    nameAr: PRAYER_LABELS_AR[name],
    time: formatClock(todayTimes[name], input.timeZone),
    isNext: !isTomorrow && name === nextName,
    isPassed: todayTimes[name].getTime() <= now.getTime(),
  }));

  const nextPrayer: PrayerTime = {
    name: nextName,
    nameAr: PRAYER_LABELS_AR[nextName],
    time: formatClock(nextAt, input.timeZone),
    isNext: true,
    isPassed: false,
  };

  const { year, month, day } = ymdInTimeZone(now, input.timeZone);
  const dateIso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return {
    schedule: {
      dateIso,
      cityLabelAr: input.cityLabelAr,
      times,
      nextPrayer,
      countdownLabelAr: formatCountdownAr(nextAt.getTime() - now.getTime(), {
        tomorrow: isTomorrow,
      }),
    },
    nextAt,
    previousAt,
    timeZone: input.timeZone,
  };
}

export function progressToNext(
  now: Date,
  previousAt: Date | null,
  nextAt: Date | null
): number {
  if (!previousAt || !nextAt) return 0;
  const span = nextAt.getTime() - previousAt.getTime();
  if (span <= 0) return 0;
  return Math.max(0, Math.min(100, ((now.getTime() - previousAt.getTime()) / span) * 100));
}
