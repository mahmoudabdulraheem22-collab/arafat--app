import { MapCamera, MapPlace, MapProviderId, MapTileConfig } from '@/types/maps';

/**
 * Provider contract — implement with Leaflet/OSM now, swap to native maps later.
 */
export type MapProvider = {
  id: MapProviderId;
  displayName: string;
  requiresApiKey: boolean;
  getTileConfig: () => MapTileConfig;
  getDefaultCamera: () => MapCamera;
  /** True when this provider can render interactive tiles in current runtime */
  isAvailable: () => boolean;
};

export type MapMarkerPayload = {
  id: string;
  latitude: number;
  longitude: number;
  title: string;
  category: MapPlace['category'];
};

export type MapRendererProps = {
  places: MapPlace[];
  selectedPlaceId?: string | null;
  camera: MapCamera;
  userLocation?: { latitude: number; longitude: number } | null;
  onMarkerPress?: (placeId: string) => void;
  onCameraChange?: (camera: MapCamera) => void;
  onReady?: () => void;
  onError?: (message: string) => void;
};
