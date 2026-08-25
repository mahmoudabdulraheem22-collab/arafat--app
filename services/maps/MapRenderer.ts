import { Platform } from 'react-native';

import { DEFAULT_MAP_CENTER, OSM_TILE_CONFIG } from './tileConfig';
import { MapProvider } from './MapProvider';

/**
 * Active map provider: OSM tiles inside a WebView+Leaflet host.
 * No Google / Mapbox API keys. Cross-platform (iOS, Android Expo Go, web).
 */
export const osmLeafletProvider: MapProvider = {
  id: 'osm-leaflet',
  displayName: 'OpenStreetMap (Leaflet)',
  requiresApiKey: false,
  getTileConfig: () => OSM_TILE_CONFIG,
  getDefaultCamera: () => ({ ...DEFAULT_MAP_CENTER }),
  isAvailable: () => true,
};

/** Reserved stub for a future react-native-maps UrlTile backend. */
export const reactNativeMapsProvider: MapProvider = {
  id: 'react-native-maps',
  displayName: 'react-native-maps + OSM UrlTile',
  requiresApiKey: false,
  getTileConfig: () => OSM_TILE_CONFIG,
  getDefaultCamera: () => ({ ...DEFAULT_MAP_CENTER }),
  isAvailable: () => false,
};

export function getActiveMapProvider(): MapProvider {
  return osmLeafletProvider;
}

export function getMapRuntimeHint(): string {
  if (Platform.OS === 'web') return 'web-leaflet';
  return `${Platform.OS}-webview-leaflet`;
}
