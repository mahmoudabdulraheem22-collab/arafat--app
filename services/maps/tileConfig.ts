import { MapTileConfig } from '@/types/maps';

/**
 * Official OpenStreetMap raster tiles — same source as openstreetmap.org.
 * Each zoom level fetches NEW {z}/{x}/{y} tiles (not a static image scale-up).
 * OSM Standard max native zoom is 19.
 */
export const OSM_TILE_CONFIG: MapTileConfig = {
  urlTemplate: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  attributionText: '© OpenStreetMap contributors',
  attributionUrl: 'https://www.openstreetmap.org/copyright',
  maxZoom: 19,
  maxNativeZoom: 19,
  minZoom: 5,
  tileSize: 256,
  detectRetina: false,
  subdomains: ['a', 'b', 'c'],
};

export const DEFAULT_MAP_CENTER = {
  latitude: 21.4225,
  longitude: 39.8262,
  zoom: 15,
} as const;
