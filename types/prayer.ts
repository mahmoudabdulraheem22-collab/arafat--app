export type PrayerName = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export type PrayerTime = {
  name: PrayerName;
  nameAr: string;
  time: string; // HH:mm
  isNext: boolean;
  isPassed: boolean;
};

export type PrayerSchedule = {
  dateIso: string;
  cityLabelAr: string;
  times: PrayerTime[];
  nextPrayer: PrayerTime | null;
  countdownLabelAr: string;
};
