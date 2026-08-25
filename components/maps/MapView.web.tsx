/**
 * Web map host — loads Leaflet only in the browser (avoids SSR window/document errors).
 * Native uses MapView.native.tsx (WebView + Leaflet) and is never imported here.
 */
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import type { MapViewHandle, MapViewProps } from '@/components/maps/mapViewTypes';
import { MAP_COLORS } from '@/constants/mapColors';
import { AppText } from '@/components/ui/AppText';
import { spacing } from '@/theme/spacing';

type ClientModule = {
  LeafletMapClient: ForwardRefExoticComponent<
    MapViewProps & RefAttributes<MapViewHandle>
  >;
};

export const MapView = forwardRef<MapViewHandle, MapViewProps>(function MapViewWeb(
  props,
  ref
) {
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const clientRef = useRef<MapViewHandle | null>(null);
  const Client = useRef<ClientModule['LeafletMapClient'] | null>(null);
  const [, bump] = useState(0);

  useImperativeHandle(
    ref,
    () => ({
      flyTo: (camera) => clientRef.current?.flyTo(camera),
      zoomBy: (delta) => clientRef.current?.zoomBy(delta),
      fitBounds: (bounds, padding) => clientRef.current?.fitBounds(bounds, padding),
    }),
    []
  );

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        if (typeof window === 'undefined' || typeof document === 'undefined') return;
        const mod = (await import('./LeafletMapClient.web')) as ClientModule;
        if (cancelled) return;
        Client.current = mod.LeafletMapClient;
        setReady(true);
        bump((n) => n + 1);
      } catch (err) {
        console.error('[MapView.web] leaflet load failed', err);
        if (!cancelled) {
          setLoadError('تعذّر تحميل مكتبة الخريطة (Leaflet).');
          props.onError?.('تعذّر تحميل مكتبة الخريطة (Leaflet).');
        }
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loadError) {
    return (
      <View style={styles.wrap}>
        <AppText variant="body" color={MAP_COLORS.RED} align="center">
          {loadError}
        </AppText>
      </View>
    );
  }

  if (!ready || !Client.current) {
    return (
      <View style={styles.wrap}>
        <ActivityIndicator color={MAP_COLORS.PRIMARY_GREEN} />
        <AppText variant="caption" color={MAP_COLORS.TEXT_SECONDARY}>
          جاري تحميل OpenStreetMap…
        </AppText>
      </View>
    );
  }

  const ClientMap = Client.current;
  return (
    <ClientMap
      ref={(instance) => {
        clientRef.current = instance;
      }}
      {...props}
    />
  );
});

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    width: '100%',
    height: '100%',
    minHeight: 320,
    backgroundColor: '#e8e8e8',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});

export type { MapViewHandle, MapViewProps };
