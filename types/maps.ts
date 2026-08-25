/**
 * Maps domain types — provider-agnostic so OSM / native / future backends can swap.
 */

import type { RitualRulingKind } from '@/types/ritualGuide';

export type MapProviderId = 'osm-leaflet' | 'react-native-maps' | 'offline-stub';

export type MapJourneyRegion = 'umrah' | 'hajj' | 'madinah';

export type PlaceCategory =
  | 'rituals'
  | 'mosques'
  | 'health'
  | 'services'
  | 'transport'
  | 'food'
  | 'hotels'
  | 'emergency'
  | 'landmarks'
  | 'water'
  | 'toilets';

export type PlaceVerificationStatus = 'verified' | 'needsVerification';

/** @deprecated Kept for type compatibility — map markers no longer encode rulings. */
export type MapRulingColor = 'wajib' | 'sunnah' | 'neutral';

export type MapCoordinates = {
  latitude: number;
  longitude: number;
};

export type MapCamera = MapCoordinates & {
  zoom: number;
};

export type MapLatLngBounds = {
  southWest: MapCoordinates;
  northEast: MapCoordinates;
};

export type MapPlace = {
  id: string;
  nameAr: string;
  nameEn?: string;
  category: PlaceCategory;
  latitude: number;
  longitude: number;
  /** Journeys this place appears under for region filters */
  journeys: MapJourneyRegion[];
  relatedRitualStepIds: string[];
  /** Primary linked ritual step (optional convenience) */
  ritualId?: string;
  /** Explicit ruling from ritual data when known; never used for marker color */
  ruling?: RitualRulingKind;
  aliases: string[];
  descriptionAr: string;
  /** Short Arabic blurb for popups */
  shortDescriptionAr?: string;
  /** Preferred zoom when focusing this place */
  recommendedZoom?: number;
  icon?: string;
  source: string;
  verificationStatus: PlaceVerificationStatus;
  needsReview?: boolean;
};

export type MapRegionMeta = {
  id: MapJourneyRegion;
  titleAr: string;
  titleEn: string;
  defaultCenter: MapCoordinates;
  defaultZoom: number;
  /** Optional area to fit when selecting the tab (e.g. mashair) */
  fitBounds?: MapLatLngBounds;
};

export type MapTileConfig = {
  urlTemplate: string;
  attributionText: string;
  attributionUrl: string;
  /** Leaflet map + layer maxZoom (typically 19 for standard OSM raster) */
  maxZoom: number;
  /** Highest zoom for which the tile server has native tiles */
  maxNativeZoom: number;
  minZoom: number;
  tileSize: number;
  /** Retina must stay off for OSM.org raster — avoids requesting z20 tiles that do not exist */
  detectRetina: boolean;
  subdomains?: string[];
};

export type UserLocationState =
  | { status: 'idle' }
  | { status: 'requesting' }
  | { status: 'granted'; coords: MapCoordinates; accuracy?: number }
  | { status: 'denied'; messageAr: string }
  | { status: 'unavailable'; messageAr: string }
  | { status: 'error'; messageAr: string };

export type NavigationResult =
  | { ok: true; messageAr: string }
  | { ok: false; messageAr: string; upcoming?: boolean };

export type PlaceSearchMatch = {
  place: MapPlace;
  score: number;
};

export type MapFocusParams = {
  placeId?: string;
  region?: MapJourneyRegion;
  ritualStepId?: string;
};
