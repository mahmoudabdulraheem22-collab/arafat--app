import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';

import {
  buildUserLocationDotHtml,
  categoryIconChar,
  MARKER_SIZE,
} from '@/components/maps/MapMarker';
import type { MapViewHandle, MapViewProps } from '@/components/maps/mapViewTypes';
import { getPlaceMarkerColor } from '@/constants/mapColors';
import { OSM_TILE_CONFIG } from '@/services/maps/tileConfig';
import { MapCamera, MapLatLngBounds } from '@/types/maps';

type BridgeMessage =
  | { type: 'ready' }
  | { type: 'markerPress'; placeId: string }
  | { type: 'camera'; latitude: number; longitude: number; zoom: number }
  | { type: 'error'; message: string };

type MarkerPayload = {
  id: string;
  latitude: number;
  longitude: number;
  title: string;
  color: string;
  iconChar?: string;
  selected: boolean;
};

function buildHtml(initial: MapCamera): string {
  const tile = OSM_TILE_CONFIG;
  const userDotSize = MARKER_SIZE.userDot;
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    html, body {
      height: 100%; width: 100%; margin: 0; padding: 0;
      overflow: hidden; background: #e8e8e8;
      touch-action: none;
    }
    #map {
      position: absolute; top: 0; left: 0; right: 0; bottom: 0;
      width: 100%; height: 100%;
    }
    .leaflet-container {
      width: 100% !important; height: 100% !important;
      background: #e8e8e8;
      font: 12px/1.5 system-ui, -apple-system, sans-serif;
    }
    .leaflet-tile-pane img.leaflet-tile,
    .leaflet-layer img.leaflet-tile {
      filter: none !important;
      opacity: 1 !important;
    }
    .leaflet-control-attribution {
      font-size: 10px; max-width: 70vw;
      background: rgba(255,255,255,.88) !important;
    }
    .leaflet-div-icon { background: transparent !important; border: none !important; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    (function () {
      var TILE_URL = ${JSON.stringify(tile.urlTemplate)};
      var ATTR = ${JSON.stringify(tile.attributionText)};
      var ATTR_URL = ${JSON.stringify(tile.attributionUrl)};
      var MAX_ZOOM = ${tile.maxZoom};
      var MAX_NATIVE_ZOOM = ${tile.maxNativeZoom};
      var MIN_ZOOM = ${tile.minZoom};
      var TILE_SIZE = ${tile.tileSize};
      var DETECT_RETINA = ${tile.detectRetina ? 'true' : 'false'};
      var SUBDOMAINS = ${JSON.stringify(tile.subdomains ?? ['a', 'b', 'c'])};
      var USER_DOT_HTML = ${JSON.stringify(buildUserLocationDotHtml())};
      var USER_DOT_SIZE = ${userDotSize};
      var INIT_LAT = ${initial.latitude};
      var INIT_LNG = ${initial.longitude};
      var INIT_ZOOM = ${initial.zoom};

      function post(payload) {
        var data = JSON.stringify(payload);
        if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
          window.ReactNativeWebView.postMessage(data);
        }
      }

      function sizeForZoom(z, selected) {
        var boost = selected ? 4 : 0;
        if (z >= 18) return 16 + boost;
        if (z >= 16) return 24 + boost;
        if (z >= 13) return 30 + boost;
        return 38 + boost;
      }

      function buildPinHtml(color, size, selected, iconChar) {
        var height = Math.round(size * 1.22);
        var border = Math.max(2, Math.round(3 * (size / 38)));
        var ring = selected
          ? 'box-shadow:0 0 0 3px ' + color + '33, 0 3px 10px rgba(0,0,0,.32);'
          : 'box-shadow:0 2px 6px rgba(0,0,0,.25);';
        var glyph = iconChar
          ? '<span style="color:#fff;font-size:' + Math.round(size * 0.32) + 'px;font-weight:700;line-height:1;">' + iconChar + '</span>'
          : '<span style="display:block;width:' + Math.round(size * 0.22) + 'px;height:' + Math.round(size * 0.22) + 'px;border-radius:50%;background:#fff;"></span>';
        return '<div style="width:' + size + 'px;height:' + height + 'px;position:relative;display:flex;align-items:flex-start;justify-content:center;">' +
          '<div style="width:' + size + 'px;height:' + size + 'px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:' + color +
          ';border:' + border + 'px solid #fff;' + ring + 'display:flex;align-items:center;justify-content:center;">' +
          '<div style="transform:rotate(45deg);display:flex;align-items:center;justify-content:center;">' + glyph + '</div></div></div>';
      }

      if (typeof L === 'undefined') {
        post({ type: 'error', message: 'تعذّر تحميل مكتبة الخريطة.' });
        return;
      }

      var map = L.map('map', {
        center: [INIT_LAT, INIT_LNG],
        zoom: INIT_ZOOM,
        minZoom: MIN_ZOOM,
        maxZoom: MAX_ZOOM,
        zoomControl: true,
        attributionControl: true,
        zoomSnap: 0.25,
        zoomDelta: 0.5,
        wheelPxPerZoomLevel: 60,
        tap: true,
        touchZoom: true,
        doubleClickZoom: true,
        scrollWheelZoom: true,
        boxZoom: false,
        keyboard: false,
        dragging: true,
        inertia: true,
        bounceAtZoomLimits: true
      });

      L.tileLayer(TILE_URL, {
        minZoom: MIN_ZOOM,
        maxZoom: MAX_ZOOM,
        maxNativeZoom: MAX_NATIVE_ZOOM,
        tileSize: TILE_SIZE,
        zoomOffset: 0,
        detectRetina: DETECT_RETINA,
        updateWhenIdle: false,
        updateWhenZooming: true,
        keepBuffer: 2,
        crossOrigin: true,
        attribution: '<a href="' + ATTR_URL + '" target="_blank" rel="noopener">' + ATTR + '</a>',
        subdomains: SUBDOMAINS
      }).addTo(map);

      var markersLayer = L.layerGroup().addTo(map);
      var userMarker = null;
      var selectedId = null;
      var placesCache = [];

      function setMarkers(places) {
        placesCache = places || placesCache;
        markersLayer.clearLayers();
        var z = map.getZoom();
        (placesCache || []).forEach(function (p) {
          var selected = p.id === selectedId;
          var size = sizeForZoom(z, selected);
          var height = Math.round(size * 1.22);
          var m = L.marker([p.latitude, p.longitude], {
            icon: L.divIcon({
              className: 'arafat-div-icon',
              html: buildPinHtml(p.color || '#6B7280', size, selected, p.iconChar),
              iconSize: [size, height],
              iconAnchor: [Math.round(size / 2), height]
            }),
            title: p.title || '',
            zIndexOffset: selected ? 800 : 0,
            keyboard: false
          });
          m.on('click', function (e) {
            if (e && e.originalEvent) L.DomEvent.stopPropagation(e.originalEvent);
            post({ type: 'markerPress', placeId: p.id });
          });
          m.addTo(markersLayer);
        });
      }

      function setUser(loc) {
        if (userMarker) { map.removeLayer(userMarker); userMarker = null; }
        if (!loc) return;
        userMarker = L.marker([loc.latitude, loc.longitude], {
          icon: L.divIcon({
            className: 'arafat-div-icon',
            html: USER_DOT_HTML,
            iconSize: [USER_DOT_SIZE, USER_DOT_SIZE],
            iconAnchor: [USER_DOT_SIZE / 2, USER_DOT_SIZE / 2]
          }),
          interactive: false,
          zIndexOffset: 1000,
          keyboard: false
        }).addTo(map);
      }

      function applyState(state) {
        if (!state) return;
        if (typeof state.selectedPlaceId !== 'undefined') selectedId = state.selectedPlaceId;
        if (state.places) setMarkers(state.places);
        else if (placesCache.length) setMarkers(placesCache);
        if (typeof state.userLocation !== 'undefined') setUser(state.userLocation);
      }

      function emitCamera() {
        var c = map.getCenter();
        post({ type: 'camera', latitude: c.lat, longitude: c.lng, zoom: map.getZoom() });
      }

      map.on('zoomend', function () {
        setMarkers(placesCache);
        emitCamera();
      });
      map.on('moveend', emitCamera);

      function fixSize() {
        try { map.invalidateSize({ animate: false }); } catch (e) {}
      }
      setTimeout(fixSize, 50);
      setTimeout(fixSize, 250);
      setTimeout(fixSize, 800);
      window.addEventListener('resize', fixSize);
      if (window.visualViewport) window.visualViewport.addEventListener('resize', fixSize);

      window.__ARA_MAP__ = {
        applyState: applyState,
        map: map,
        fixSize: fixSize,
        flyTo: function (lat, lng, zoom) {
          map.flyTo([lat, lng], typeof zoom === 'number' ? zoom : map.getZoom(), {
            duration: 0.85,
            easeLinearity: 0.25
          });
        },
        zoomBy: function (delta) {
          map.setZoom(map.getZoom() + (delta || 0));
        },
        fitBounds: function (swLat, swLng, neLat, neLng, pad) {
          map.fitBounds([[swLat, swLng], [neLat, neLng]], {
            padding: [pad || 40, pad || 40],
            maxZoom: 14,
            animate: true
          });
        }
      };

      map.whenReady(function () {
        fixSize();
        post({ type: 'ready' });
      });

      function handleInbound(raw) {
        try {
          var data = typeof raw === 'string' ? JSON.parse(raw) : raw;
          if (!data) return;
          if (data.type === 'setState') applyState(data.payload);
          if (data.type === 'flyTo' && data.payload) {
            window.__ARA_MAP__.flyTo(data.payload.latitude, data.payload.longitude, data.payload.zoom);
          }
          if (data.type === 'zoomBy' && data.payload) {
            window.__ARA_MAP__.zoomBy(data.payload.delta || 0);
          }
          if (data.type === 'fitBounds' && data.payload) {
            var b = data.payload;
            window.__ARA_MAP__.fitBounds(
              b.southWest.latitude, b.southWest.longitude,
              b.northEast.latitude, b.northEast.longitude,
              b.padding || 40
            );
          }
          if (data.type === 'invalidateSize') fixSize();
        } catch (e) {}
      }

      document.addEventListener('message', function (event) { handleInbound(event.data); });
      window.addEventListener('message', function (event) { handleInbound(event.data); });
    })();
  </script>
</body>
</html>`;
}

export const MapView = forwardRef<MapViewHandle, MapViewProps>(function MapViewNative(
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
  const webRef = useRef<WebView>(null);
  const readyRef = useRef(false);
  const html = useMemo(() => buildHtml(initialCamera), []);

  const injectCommand = useCallback((message: object) => {
    const serialized = JSON.stringify(message);
    webRef.current?.injectJavaScript?.(
      `(function(){try{var e=${serialized};var m=window.__ARA_MAP__;if(!m)return true;if(e.type==='setState'){m.applyState(e.payload);}else if(e.type==='flyTo'&&e.payload){m.flyTo(e.payload.latitude,e.payload.longitude,e.payload.zoom);}else if(e.type==='zoomBy'&&e.payload){m.zoomBy(e.payload.delta||0);}else if(e.type==='fitBounds'&&e.payload){var b=e.payload;m.fitBounds(b.southWest.latitude,b.southWest.longitude,b.northEast.latitude,b.northEast.longitude,b.padding||40);}else if(e.type==='invalidateSize'){m.fixSize();} }catch(err){} return true;})();`
    );
  }, []);

  const pushMarkers = useCallback(() => {
    if (!readyRef.current) return;
    const payload: MarkerPayload[] = places.map((p) => ({
      id: p.id,
      latitude: p.latitude,
      longitude: p.longitude,
      title: p.nameAr,
      color: getPlaceMarkerColor(p.journeys, activeRegion),
      iconChar: categoryIconChar(p.category),
      selected: p.id === selectedPlaceId,
    }));
    injectCommand({
      type: 'setState',
      payload: {
        places: payload,
        selectedPlaceId: selectedPlaceId ?? null,
        userLocation: userLocation ?? null,
      },
    });
  }, [places, selectedPlaceId, userLocation, activeRegion, injectCommand]);

  useEffect(() => {
    pushMarkers();
  }, [pushMarkers]);

  useImperativeHandle(
    ref,
    () => ({
      flyTo: (next) => injectCommand({ type: 'flyTo', payload: next }),
      zoomBy: (delta) => injectCommand({ type: 'zoomBy', payload: { delta } }),
      fitBounds: (bounds: MapLatLngBounds, padding = 40) =>
        injectCommand({ type: 'fitBounds', payload: { ...bounds, padding } }),
    }),
    [injectCommand]
  );

  const onMessage = useCallback(
    (event: WebViewMessageEvent) => {
      try {
        const data = JSON.parse(event.nativeEvent.data) as BridgeMessage;
        if (data.type === 'ready') {
          readyRef.current = true;
          injectCommand({ type: 'invalidateSize' });
          pushMarkers();
          onReady?.();
        } else if (data.type === 'markerPress') {
          onMarkerPress?.(data.placeId);
        } else if (data.type === 'camera') {
          onCameraChange?.({
            latitude: data.latitude,
            longitude: data.longitude,
            zoom: data.zoom,
          });
        } else if (data.type === 'error') {
          onError?.(data.message);
        }
      } catch {
        // ignore
      }
    },
    [onMarkerPress, onCameraChange, onReady, onError, pushMarkers, injectCommand]
  );

  return (
    <View
      style={styles.wrap}
      onLayout={() => {
        if (readyRef.current) injectCommand({ type: 'invalidateSize' });
      }}>
      <WebView
        ref={webRef}
        originWhitelist={['*']}
        source={{ html }}
        onMessage={onMessage}
        onError={() => onError?.('تعذّر تحميل الخريطة.')}
        onHttpError={() => onError?.('تعذّر تحميل بلاطات الخريطة.')}
        style={styles.web}
        javaScriptEnabled
        domStorageEnabled
        setSupportMultipleWindows={false}
        mixedContentMode="always"
        allowFileAccess
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        scalesPageToFit={false}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        androidLayerType="hardware"
        onLoadEnd={() => injectCommand({ type: 'invalidateSize' })}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#e8e8e8',
    minHeight: 280,
  },
  web: {
    flex: 1,
    backgroundColor: 'transparent',
    width: '100%',
    height: '100%',
  },
});

export type { MapViewHandle, MapViewProps };
