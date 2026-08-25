import { getPlaceMarkerColor, MAP_COLORS } from '@/constants/mapColors';
import type { MapJourneyRegion, PlaceCategory } from '@/types/maps';

/** Shared pin sizes — used by Leaflet HTML markers and native previews. */
export const MARKER_SIZE = {
  normal: 38,
  selected: 46,
  medium: 30,
  compact: 24,
  tiny: 16,
  userDot: 18,
  border: 3,
} as const;

export type MapMarkerOptions = {
  category?: PlaceCategory | string;
  /** Hex pin color (region-based visual only) */
  color?: string;
  journeys?: MapJourneyRegion[];
  activeRegion?: MapJourneyRegion | null;
  selected?: boolean;
  sizePx?: number;
  iconChar?: string;
};

/**
 * Shared MapMarker — teardrop pin HTML for OSM Leaflet hosts.
 * Color distinguishes place groups visually — never encodes شريعة rulings.
 */
export function buildMapMarkerHtml(options: MapMarkerOptions): string {
  const color =
    options.color ??
    (options.journeys
      ? getPlaceMarkerColor(options.journeys, options.activeRegion)
      : MAP_COLORS.NEUTRAL);
  const selected = Boolean(options.selected);
  const size = options.sizePx ?? (selected ? MARKER_SIZE.selected : MARKER_SIZE.normal);
  const height = Math.round(size * 1.22);
  const border = Math.max(2, Math.round(MARKER_SIZE.border * (size / MARKER_SIZE.normal)));
  const ring = selected
    ? `box-shadow:0 0 0 3px ${color}33, 0 3px 10px rgba(0,0,0,.32);`
    : `box-shadow:0 2px 6px rgba(0,0,0,.25);`;
  const icon = options.iconChar
    ? `<span style="color:${MAP_COLORS.WHITE};font-size:${Math.round(size * 0.32)}px;font-weight:700;line-height:1;">${options.iconChar}</span>`
    : `<span style="display:block;width:${Math.round(size * 0.22)}px;height:${Math.round(size * 0.22)}px;border-radius:50%;background:${MAP_COLORS.WHITE};opacity:.95;"></span>`;

  return `<div class="arafat-marker${selected ? ' is-selected' : ''}" style="
    width:${size}px;height:${height}px;position:relative;display:flex;align-items:flex-start;justify-content:center;
  ">
    <div style="
      width:${size}px;height:${size}px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);
      background:${color};border:${border}px solid ${MAP_COLORS.PIN_BORDER};${ring}
      display:flex;align-items:center;justify-content:center;
    ">
      <div style="transform:rotate(45deg);display:flex;align-items:center;justify-content:center;">${icon}</div>
    </div>
  </div>`;
}

export function getMapMarkerIconSize(
  selected?: boolean,
  sizePx?: number
): { iconSize: [number, number]; iconAnchor: [number, number] } {
  const size = sizePx ?? (selected ? MARKER_SIZE.selected : MARKER_SIZE.normal);
  const height = Math.round(size * 1.22);
  return {
    iconSize: [size, height],
    iconAnchor: [Math.round(size / 2), height],
  };
}

/** Zoom-dependent sizing so high zoom reveals OSM detail under pins. */
export function markerBaseSizeForZoom(zoom: number, selected?: boolean): number {
  const selectedBoost = selected ? 4 : 0;
  if (zoom >= 18) return MARKER_SIZE.tiny + selectedBoost;
  if (zoom >= 16) return MARKER_SIZE.compact + selectedBoost;
  if (zoom >= 13) return MARKER_SIZE.medium + selectedBoost;
  return MARKER_SIZE.normal + selectedBoost;
}

export function buildUserLocationDotHtml(): string {
  const d = MARKER_SIZE.userDot;
  const color = MAP_COLORS.USER_LOCATION;
  return `<div style="
    width:${d}px;height:${d}px;border-radius:50%;
    background:${color};border:3px solid ${MAP_COLORS.WHITE};
    box-shadow:0 0 0 4px ${color}40, 0 2px 6px rgba(0,0,0,.25);
  "></div>`;
}

export function categoryIconChar(category: PlaceCategory | string): string | undefined {
  switch (category) {
    case 'mosques':
    case 'mosque':
      return '☽';
    case 'rituals':
    case 'ritual':
      return '◆';
    case 'landmarks':
    case 'landmark':
      return '▲';
    case 'water':
      return '◉';
    case 'health':
    case 'emergency':
      return '+';
    default:
      return undefined;
  }
}
