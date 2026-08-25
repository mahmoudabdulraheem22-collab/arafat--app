import { HAJJ_PLACES } from './hajj';
import { MAKKAH_PLACES } from './makkah';
import { MADINAH_PLACES } from './madinah';
import { MapPlace } from '@/types/maps';

/** Combined catalog — prefer region modules for edits. */
export const MAP_PLACES: MapPlace[] = [
  ...MAKKAH_PLACES,
  ...HAJJ_PLACES,
  ...MADINAH_PLACES,
];

export function getAllMapPlaces(): MapPlace[] {
  return MAP_PLACES;
}

export function getVerifiedMapPlaces(): MapPlace[] {
  return MAP_PLACES.filter(
    (p) =>
      p.verificationStatus === 'verified' &&
      !p.needsReview &&
      Number.isFinite(p.latitude) &&
      Number.isFinite(p.longitude) &&
      !(p.latitude === 0 && p.longitude === 0)
  );
}

export function getNeedsReviewMapPlaces(): MapPlace[] {
  return MAP_PLACES.filter(
    (p) => p.verificationStatus === 'needsVerification' || p.needsReview === true
  );
}
