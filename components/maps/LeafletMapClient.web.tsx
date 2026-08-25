/**
 * Client-only Leaflet map (imported dynamically from MapView.web.tsx).
 * Static imports keep Metro on a clear resolve path; DivIcons avoid Leaflet PNG assets.
 */
import {
  forwardRef,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type MutableRefObject,
} from 'react';
import { StyleSheet, View } from 'react-native';
import * as LeafletNamespace from 'leaflet';
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from 'react-leaflet';

// Leaflet CSS loaded via CDN in ensureLeafletCss() — Metro cannot resolve
// leaflet.css image url(...) assets, which breaks Expo CSS imports.

import {
  buildMapMarkerHtml,
  buildUserLocationDotHtml,
  categoryIconChar,
  MARKER_SIZE,
  markerBaseSizeForZoom,
} from '@/components/maps/MapMarker';
import type { MapViewHandle, MapViewProps } from '@/components/maps/mapViewTypes';
import { getPlaceMarkerColor } from '@/constants/mapColors';
import { OSM_TILE_CONFIG } from '@/services/maps/tileConfig';
import type { MapPlace } from '@/types/maps';

/** Leaflet UMD interop — Metro may expose default or namespace. */
const L = ((LeafletNamespace as { default?: typeof LeafletNamespace }).default ??
  LeafletNamespace) as typeof import('leaflet');

function ensureLeafletCss() {
  if (typeof document === 'undefined') return;

  if (!document.getElementById('arafat-leaflet-cdn-css')) {
    const link = document.createElement('link');
    link.id = 'arafat-leaflet-cdn-css';
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(link);
  }

  if (document.getElementById('arafat-leaflet-css-fix')) return;
  const style = document.createElement('style');
  style.id = 'arafat-leaflet-css-fix';
  style.textContent = `
    .leaflet-container {
      width: 100% !important;
      height: 100% !important;
      min-height: 320px;
      background: #e8e8e8;
      font: 12px/1.5 system-ui, sans-serif;
      z-index: 0;
    }
    .leaflet-div-icon,
    .arafat-div-icon {
      background: transparent !important;
      border: none !important;
    }
    .leaflet-tile-pane img.leaflet-tile {
      filter: none !important;
      opacity: 1 !important;
    }
  `;
  document.head.appendChild(style);
}

function makePinIcon(html: string, size: number, height: number) {
  return L.divIcon({
    className: 'arafat-div-icon',
    html,
    iconSize: [size, height],
    iconAnchor: [Math.round(size / 2), height],
  });
}

const PlaceMarkers = memo(function PlaceMarkers({
  places,
  activeRegion,
  selectedPlaceId,
  zoom,
  onMarkerPress,
}: {
  places: MapPlace[];
  activeRegion: MapViewProps['activeRegion'];
  selectedPlaceId?: string | null;
  zoom: number;
  onMarkerPress?: (id: string) => void;
}) {
  return (
    <>
      {places.map((place) => {
        const selected = place.id === selectedPlaceId;
        const size = markerBaseSizeForZoom(zoom, selected);
        const height = Math.round(size * 1.22);
        const color = getPlaceMarkerColor(place.journeys, activeRegion);
        const icon = makePinIcon(
          buildMapMarkerHtml({
            color,
            selected,
            sizePx: size,
            iconChar: categoryIconChar(place.category),
          }),
          size,
          height
        );
        return (
          <Marker
            key={place.id}
            position={[place.latitude, place.longitude]}
            icon={icon}
            eventHandlers={{
              click: () => onMarkerPress?.(place.id),
            }}
            zIndexOffset={selected ? 800 : 0}
          />
        );
      })}
    </>
  );
});

function MapController({
  mapRef,
  onReady,
  onCameraChange,
}: {
  mapRef: MutableRefObject<L.Map | null>;
  onReady?: () => void;
  onCameraChange?: MapViewProps['onCameraChange'];
}) {
  const map = useMap();

  useEffect(() => {
    mapRef.current = map;
    ensureLeafletCss();
    const fix = () => {
      try {
        map.invalidateSize({ animate: false });
      } catch {
        // ignore
      }
    };
    fix();
    const timers = [50, 250, 600, 1200].map((ms) => setTimeout(fix, ms));
    onReady?.();
    window.addEventListener('resize', fix);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('resize', fix);
    };
  }, [map, mapRef, onReady]);

  useMapEvents({
    moveend: () => {
      const c = map.getCenter();
      onCameraChange?.({ latitude: c.lat, longitude: c.lng, zoom: map.getZoom() });
    },
    zoomend: () => {
      const c = map.getCenter();
      onCameraChange?.({ latitude: c.lat, longitude: c.lng, zoom: map.getZoom() });
    },
  });

  return null;
}

export const LeafletMapClient = forwardRef<MapViewHandle, MapViewProps>(
  function LeafletMapClient(
    {
      places,
      activeRegion,
      initialCamera,
      selectedPlaceId,
      userLocation,
      onMarkerPress,
      onCameraChange,
      onReady,
      onError,
    },
    ref
  ) {
    const [zoom, setZoom] = useState(initialCamera.zoom);
    const mapRef = useRef<L.Map | null>(null);
    const readySent = useRef(false);
    const tile = OSM_TILE_CONFIG;

    useEffect(() => {
      ensureLeafletCss();
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        flyTo: (camera) => {
          mapRef.current?.flyTo([camera.latitude, camera.longitude], camera.zoom, {
            duration: 0.85,
          });
        },
        zoomBy: (delta) => {
          const map = mapRef.current;
          if (!map) return;
          map.setZoom(map.getZoom() + delta);
        },
        fitBounds: (bounds, padding = 40) => {
          mapRef.current?.fitBounds(
            [
              [bounds.southWest.latitude, bounds.southWest.longitude],
              [bounds.northEast.latitude, bounds.northEast.longitude],
            ],
            { padding: [padding, padding], maxZoom: 14, animate: true }
          );
        },
      }),
      []
    );

    const handleReady = useCallback(() => {
      if (readySent.current) return;
      readySent.current = true;
      onReady?.();
    }, [onReady]);

    const handleCamera = useCallback(
      (camera: { latitude: number; longitude: number; zoom: number }) => {
        setZoom(camera.zoom);
        onCameraChange?.(camera);
      },
      [onCameraChange]
    );

    return (
      <View style={styles.wrap}>
        <div style={hostStyle}>
          <MapContainer
            center={[initialCamera.latitude, initialCamera.longitude]}
            zoom={initialCamera.zoom}
            minZoom={tile.minZoom}
            maxZoom={tile.maxZoom}
            zoomControl
            scrollWheelZoom
            doubleClickZoom
            touchZoom
            style={mapStyle}
            attributionControl>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
              maxZoom={tile.maxZoom}
              maxNativeZoom={tile.maxNativeZoom}
              minZoom={tile.minZoom}
              tileSize={256}
              detectRetina={false}
              subdomains={['a', 'b', 'c']}
              updateWhenZooming
              keepBuffer={2}
              eventHandlers={{
                tileerror: () => onError?.('تعذّر تحميل بلاطات الخريطة.'),
              }}
            />
            <MapController
              mapRef={mapRef}
              onReady={handleReady}
              onCameraChange={handleCamera}
            />
            <PlaceMarkers
              places={places}
              activeRegion={activeRegion}
              selectedPlaceId={selectedPlaceId}
              zoom={zoom}
              onMarkerPress={onMarkerPress}
            />
            {userLocation ? (
              <Marker
                position={[userLocation.latitude, userLocation.longitude]}
                interactive={false}
                zIndexOffset={1000}
                icon={L.divIcon({
                  className: 'arafat-div-icon',
                  html: buildUserLocationDotHtml(),
                  iconSize: [MARKER_SIZE.userDot, MARKER_SIZE.userDot],
                  iconAnchor: [MARKER_SIZE.userDot / 2, MARKER_SIZE.userDot / 2],
                })}
              />
            ) : null}
          </MapContainer>
        </div>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    width: '100%',
    height: '100%',
    minHeight: 320,
    backgroundColor: '#e8e8e8',
    overflow: 'hidden',
    position: 'relative',
  },
});

const hostStyle = {
  position: 'absolute' as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  width: '100%',
  height: '100%',
  minHeight: 320,
};

const mapStyle = {
  width: '100%',
  height: '100%',
  minHeight: 320,
};

export default LeafletMapClient;
