import { DEFAULT_PROFILE } from '@/services/user/profile';

function getPartOfDayAr(hour: number): string {
  if (hour < 5) return 'ليلة طيبة';
  if (hour < 12) return 'صباح الخير';
  if (hour < 17) return 'مساء الخير';
  if (hour < 21) return 'مساء النور';
  return 'ليلة طيبة';
}

export function useGreeting(displayNameAr = DEFAULT_PROFILE.displayNameAr) {
  const hour = new Date().getHours();
  const greetingAr = getPartOfDayAr(hour);
  return {
    greetingAr,
    displayNameAr,
    headlineAr: `${greetingAr}، ${displayNameAr}`,
  };
}
