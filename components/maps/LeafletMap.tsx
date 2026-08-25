/**
 * Legacy re-export — prefer `@/components/maps/MapView`.
 * Native maps continue to use WebView + Leaflet; Web uses react-leaflet.
 */
export { MapView as LeafletMap, type MapViewHandle as LeafletMapHandle } from './MapView';
