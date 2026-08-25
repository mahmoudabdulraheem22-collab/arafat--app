import type { MapJourneyRegion, PlaceCategory } from '@/types/maps';

/**
 * Visual tokens for map UI chrome & APP markers only.
 * OSM tiles stay un-tinted. Marker colors distinguish place groups — NOT rulings.
 */
export const MAP_COLORS = {
  PRIMARY_GREEN: '#006C45',
  TEAL: '#0D9488',
  PURPLE: '#7C3AED',
  BLUE: '#2563EB',
  ORANGE: '#D97706',
  GOLD: '#C89B3C',
  RED: '#DC2626',
  NEUTRAL: '#6B7280',
  SURFACE: '#FFFFFF',
  SOFT_GREEN: '#EEF7F2',
  TEXT_PRIMARY: '#1F2937',
  TEXT_SECONDARY: '#6B7280',
  WHITE: '#FFFFFF',
  PIN_BORDER: '#FFFFFF',
  USER_LOCATION: '#2563EB',
  /** Region marker palette */
  REGION_UMRAH: '#0D9488',
  REGION_HAJJ: '#D97706',
  REGION_MADINAH: '#7C3AED',
} as const;

export type MapColorToken = (typeof MAP_COLORS)[keyof typeof MAP_COLORS];

export function getRegionMarkerColor(region: MapJourneyRegion | string): string {
  switch (region) {
    case 'umrah':
      return MAP_COLORS.REGION_UMRAH;
    case 'hajj':
      return MAP_COLORS.REGION_HAJJ;
    case 'madinah':
      return MAP_COLORS.REGION_MADINAH;
    default:
      return MAP_COLORS.NEUTRAL;
  }
}

/** Pick marker color from active tab if the place belongs there, else first journey. */
export function getPlaceMarkerColor(
  journeys: MapJourneyRegion[],
  activeRegion?: MapJourneyRegion | null
): string {
  if (activeRegion && journeys.includes(activeRegion)) {
    return getRegionMarkerColor(activeRegion);
  }
  return getRegionMarkerColor(journeys[0] ?? 'umrah');
}

export const CATEGORY_COLORS: Record<string, string> = {
  rituals: MAP_COLORS.REGION_UMRAH,
  mosques: MAP_COLORS.TEAL,
  landmarks: MAP_COLORS.ORANGE,
  water: MAP_COLORS.BLUE,
  health: MAP_COLORS.RED,
  emergency: MAP_COLORS.RED,
  transport: MAP_COLORS.BLUE,
  food: MAP_COLORS.ORANGE,
  hotels: MAP_COLORS.GOLD,
  services: MAP_COLORS.PRIMARY_GREEN,
  toilets: MAP_COLORS.TEAL,
  userLocation: MAP_COLORS.USER_LOCATION,
};

export function getMarkerColor(category: PlaceCategory | string | 'userLocation'): string {
  return CATEGORY_COLORS[category] ?? MAP_COLORS.PRIMARY_GREEN;
}

export const CATEGORY_LABELS_AR: Record<string, string> = {
  rituals: 'مناسك / شعائر',
  mosques: 'مساجد',
  landmarks: 'معالم',
  water: 'مياه / زمزم',
  health: 'صحة',
  emergency: 'طوارئ',
  transport: 'مواصلات',
  food: 'طعام',
  hotels: 'فنادق',
  services: 'خدمات',
  toilets: 'دورات مياه',
  userLocation: 'موقعي',
};

/** Region legend only — no شرعي rulings. */
export const REGION_LEGEND_ENTRIES: {
  key: string;
  labelAr: string;
  color: string;
}[] = [
  { key: 'umrah', labelAr: 'مكة والعمرة', color: MAP_COLORS.REGION_UMRAH },
  { key: 'hajj', labelAr: 'مشاعر الحج', color: MAP_COLORS.REGION_HAJJ },
  { key: 'madinah', labelAr: 'المدينة والزيارة', color: MAP_COLORS.REGION_MADINAH },
  { key: 'userLocation', labelAr: 'موقعي', color: MAP_COLORS.USER_LOCATION },
];

export const LEGEND_ENTRIES = REGION_LEGEND_ENTRIES;
