export { MapView, type MapViewHandle, type MapViewProps } from './MapView';
export type { LeafletMapHandle } from './mapViewTypes';
/** @deprecated Prefer MapView — native WebView Leaflet host remains under platform file. */
export { MapView as LeafletMap } from './MapView';
export {
  buildMapMarkerHtml,
  buildUserLocationDotHtml,
  categoryIconChar,
  getMapMarkerIconSize,
  MARKER_SIZE,
  markerBaseSizeForZoom,
} from './MapMarker';
export { PlacePopupCard } from './PlacePopupCard';
export { RegionTabs } from './RegionTabs';
export { CategoryFilterChips } from './CategoryFilterChips';
export { MapLegendSheet } from './MapLegendSheet';
export { MapFloatingControls } from './MapFloatingControls';
