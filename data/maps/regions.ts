import { MapJourneyRegion, MapRegionMeta } from '@/types/maps';
import { HAJJ_MASHAIR_BOUNDS } from './hajjSites';

/** Default camera per journey region (verified landmark centers). */
export const MAP_REGIONS: MapRegionMeta[] = [
  {
    id: 'umrah',
    titleAr: 'مكة والعمرة',
    titleEn: 'Makkah & Umrah',
    defaultCenter: { latitude: 21.4225, longitude: 39.8262 },
    defaultZoom: 16,
  },
  {
    id: 'hajj',
    titleAr: 'مشاعر الحج',
    titleEn: 'Hajj Mashair',
    defaultCenter: { latitude: 21.38, longitude: 39.92 },
    defaultZoom: 12,
    fitBounds: HAJJ_MASHAIR_BOUNDS,
  },
  {
    id: 'madinah',
    titleAr: 'المدينة والزيارة',
    titleEn: 'Madinah & Ziyarah',
    defaultCenter: { latitude: 24.4687, longitude: 39.6112 },
    defaultZoom: 14,
  },
];

export function getMapRegion(id: MapJourneyRegion | string): MapRegionMeta | undefined {
  return MAP_REGIONS.find((r) => r.id === id);
}
