/**
 * Re-exports map POI/region types from the shared app types module.
 * Prefer `@/types/maps` in new code; this file satisfies the centralized maps layout.
 */
export type {
  MapCamera,
  MapCoordinates,
  MapFocusParams,
  MapJourneyRegion,
  MapLatLngBounds,
  MapPlace,
  MapProviderId,
  MapRegionMeta,
  MapRulingColor,
  MapTileConfig,
  NavigationResult,
  PlaceCategory,
  PlaceSearchMatch,
  PlaceVerificationStatus,
  UserLocationState,
} from '@/types/maps';
