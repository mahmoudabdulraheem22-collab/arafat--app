import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  MapFloatingControls,
  MapLegendSheet,
  MapView,
  MapViewHandle,
  PlacePopupCard,
  RegionTabs,
} from '@/components/maps';
import { AppText } from '@/components/ui/AppText';
import { MAP_COLORS, REGION_LEGEND_ENTRIES } from '@/constants/mapColors';
import { getMapRegion } from '@/data/maps/regions';
import { useMapPlaces } from '@/hooks/maps/useMapPlaces';
import { useUserLocation } from '@/hooks/maps/useUserLocation';
import { LocationService } from '@/services/maps/LocationService';
import { NavigationService } from '@/services/maps/NavigationService';
import { PlacesRepository } from '@/services/maps/PlacesRepository';
import { DEFAULT_MAP_CENTER } from '@/services/maps/tileConfig';
import { MapCamera, MapJourneyRegion, MapPlace } from '@/types/maps';
import { spacing } from '@/theme/spacing';

/** الخريطة التفاعلية الرسمية للحرمين الشريفين (هيئة العناية بشؤون الحرمين). */
const HARAMAIN_MAP_URL = 'https://maps.alharamain.gov.sa/navQ/default-kiosk/3?lang=ar';

export default function MapScreen() {
  const params = useLocalSearchParams<{
    placeId?: string;
    region?: string;
    ritualStepId?: string;
  }>();

  const mapRef = useRef<MapViewHandle>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [legendOpen, setLegendOpen] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const { region, setRegion, query, setQuery, places, searchMatches } = useMapPlaces({
    region: 'umrah',
  });

  const { coords, messageAr, isRequesting, requestLocation } = useUserLocation();

  const initialCamera = useMemo<MapCamera>(() => {
    const meta = getMapRegion('umrah');
    return meta
      ? {
          latitude: meta.defaultCenter.latitude,
          longitude: meta.defaultCenter.longitude,
          zoom: meta.defaultZoom,
        }
      : { ...DEFAULT_MAP_CENTER };
  }, []);

  const selectedPlace: MapPlace | null = useMemo(() => {
    if (!selectedId) return null;
    return PlacesRepository.getById(selectedId) ?? places.find((p) => p.id === selectedId) ?? null;
  }, [selectedId, places]);

  const distanceLabel = useMemo(() => {
    if (!selectedPlace || !coords) return null;
    return LocationService.formatDistanceAr(
      LocationService.distanceMeters(coords, {
        latitude: selectedPlace.latitude,
        longitude: selectedPlace.longitude,
      })
    );
  }, [selectedPlace, coords]);

  const focusPlace = useCallback((place: MapPlace, zoom?: number) => {
    const z = zoom ?? place.recommendedZoom ?? 17;
    setSelectedId(place.id);
    mapRef.current?.flyTo({
      latitude: place.latitude,
      longitude: place.longitude,
      zoom: z,
    });
  }, []);

  const goToRegion = useCallback((next: MapJourneyRegion) => {
    const meta = getMapRegion(next);
    if (!meta) return;
    if (meta.fitBounds) {
      mapRef.current?.fitBounds(meta.fitBounds, 48);
    } else {
      mapRef.current?.flyTo({
        latitude: meta.defaultCenter.latitude,
        longitude: meta.defaultCenter.longitude,
        zoom: meta.defaultZoom,
      });
    }
  }, []);

  useEffect(() => {
    const regionParam = params.region as MapJourneyRegion | undefined;
    if (regionParam && ['umrah', 'hajj', 'madinah'].includes(regionParam)) {
      setRegion(regionParam);
    }

    let place: MapPlace | undefined;
    if (params.placeId) place = PlacesRepository.getById(params.placeId);
    if (!place && params.ritualStepId) {
      place = PlacesRepository.getByRitualStepId(params.ritualStepId);
    }
    if (place && place.verificationStatus === 'verified' && !place.needsReview) {
      focusPlace(place);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mapReady) return;
    if (selectedId) return;
    goToRegion(region);
  }, [region, mapReady, selectedId, goToRegion]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const onRegionChange = useCallback(
    (next: MapJourneyRegion) => {
      setSelectedId(null);
      setQuery('');
      setSearchOpen(false);
      setRegion(next);
    },
    [setRegion, setQuery]
  );

  const onMyLocation = useCallback(async () => {
    const result = await requestLocation();
    if (result.status === 'granted') {
      mapRef.current?.flyTo({
        latitude: result.coords.latitude,
        longitude: result.coords.longitude,
        zoom: 16,
      });
    } else if (
      result.status === 'denied' ||
      result.status === 'unavailable' ||
      result.status === 'error'
    ) {
      setToast(result.messageAr);
    }
  }, [requestLocation]);

  const onGoHere = useCallback(async () => {
    if (!selectedPlace) return;
    const result = await NavigationService.navigateToPlace(selectedPlace);
    setToast(result.messageAr);
  }, [selectedPlace]);

  const onPickSearch = useCallback(
    (place: MapPlace) => {
      if (!place.journeys.includes(region)) {
        setRegion(place.journeys[0] ?? region);
      }
      setQuery(place.nameAr);
      setSearchOpen(false);
      focusPlace(place, place.recommendedZoom ?? 17);
    },
    [focusPlace, region, setRegion, setQuery]
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safe}>
      <View style={styles.header}>
        <AppText variant="title" color={MAP_COLORS.TEXT_PRIMARY}>
          موقعي
        </AppText>
        <TextInput
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            setSearchOpen(text.trim().length > 0);
          }}
          onFocus={() => setSearchOpen(query.trim().length > 0)}
          placeholder="بحث: مكة · عرفات · منى · المدينة · قباء…"
          placeholderTextColor={MAP_COLORS.TEXT_SECONDARY}
          style={styles.search}
          textAlign="right"
          accessibilityLabel="بحث في الخريطة"
        />
        {searchOpen && searchMatches.length > 0 ? (
          <View style={styles.searchResults}>
            {searchMatches.slice(0, 8).map((m) => (
              <Pressable
                key={m.place.id}
                onPress={() => onPickSearch(m.place)}
                style={styles.searchItem}
                accessibilityRole="button">
                <AppText variant="body" color={MAP_COLORS.TEXT_PRIMARY} numberOfLines={1}>
                  {m.place.nameAr}
                </AppText>
                <AppText variant="caption" color={MAP_COLORS.TEXT_SECONDARY} numberOfLines={1}>
                  {m.place.shortDescriptionAr ?? m.place.descriptionAr}
                </AppText>
              </Pressable>
            ))}
          </View>
        ) : null}
      </View>

      <RegionTabs value={region} onChange={onRegionChange} />

      <Pressable
        onPress={() => Linking.openURL(HARAMAIN_MAP_URL)}
        style={({ pressed }) => [styles.haramainBtn, pressed && styles.haramainBtnPressed]}
        accessibilityRole="link"
        accessibilityLabel="فتح الخريطة التفاعلية الرسمية للحرمين">
        <AppText variant="label" color={MAP_COLORS.SURFACE}>
          الخريطة التفاعلية للحرمين ↗
        </AppText>
      </Pressable>

      <View style={styles.inlineLegend}>
        {REGION_LEGEND_ENTRIES.map((e) => (
          <View key={e.key} style={styles.legendChip}>
            <View style={[styles.dot, { backgroundColor: e.color }]} />
            <AppText variant="caption" color={MAP_COLORS.TEXT_SECONDARY}>
              {e.labelAr}
            </AppText>
          </View>
        ))}
      </View>

      <View style={styles.mapShell}>
        {!mapReady && !mapError ? (
          <View style={styles.loading} pointerEvents="none">
            <ActivityIndicator color={MAP_COLORS.PRIMARY_GREEN} />
            <AppText variant="caption" color={MAP_COLORS.TEXT_SECONDARY}>
              جاري تحميل OpenStreetMap…
            </AppText>
          </View>
        ) : null}
        {mapError ? (
          <View style={styles.errorBanner} pointerEvents="none">
            <AppText variant="caption" color={MAP_COLORS.RED} align="center">
              {mapError}
            </AppText>
          </View>
        ) : null}

        <MapView
          ref={mapRef}
          places={places}
          activeRegion={region}
          initialCamera={initialCamera}
          selectedPlaceId={selectedId}
          userLocation={coords}
          onMarkerPress={(id) => {
            const place = places.find((p) => p.id === id) ?? PlacesRepository.getById(id);
            if (place) focusPlace(place, place.recommendedZoom ?? 18);
          }}
          onReady={() => {
            setMapReady(true);
            setMapError(null);
          }}
          onError={(msg) => {
            // Don't block the map forever — show banner but clear loading
            setMapReady(true);
            setMapError(msg);
          }}
        />

        <MapFloatingControls
          onZoomIn={() => mapRef.current?.zoomBy(1)}
          onZoomOut={() => mapRef.current?.zoomBy(-1)}
          onMyLocation={onMyLocation}
          onLegend={() => setLegendOpen(true)}
          locating={isRequesting}
        />

        {selectedPlace ? (
          <View style={styles.popupAnchor}>
            <PlacePopupCard
              place={selectedPlace}
              activeRegion={region}
              distanceLabel={distanceLabel}
              onClose={() => setSelectedId(null)}
              onShowOnMap={() => focusPlace(selectedPlace, selectedPlace.recommendedZoom ?? 18)}
              onGoHere={onGoHere}
            />
          </View>
        ) : null}

        {toast || messageAr ? (
          <View style={styles.toast}>
            <AppText variant="caption" color={MAP_COLORS.TEXT_PRIMARY} align="center">
              {toast ?? messageAr}
            </AppText>
          </View>
        ) : null}
      </View>

      <View style={styles.attrRow}>
        <AppText
          variant="caption"
          color={MAP_COLORS.TEXT_SECONDARY}
          onPress={() => Linking.openURL('https://www.openstreetmap.org/copyright')}
          accessibilityRole="link">
          © OpenStreetMap contributors
        </AppText>
      </View>

      <MapLegendSheet visible={legendOpen} onClose={() => setLegendOpen(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: MAP_COLORS.SOFT_GREEN,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    gap: spacing.xs,
    zIndex: 8,
  },
  search: {
    backgroundColor: MAP_COLORS.SURFACE,
    borderRadius: 14,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 44,
    color: MAP_COLORS.TEXT_PRIMARY,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    writingDirection: 'rtl',
  },
  searchResults: {
    backgroundColor: MAP_COLORS.SURFACE,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
    maxHeight: 220,
  },
  searchItem: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
    alignItems: 'flex-end',
    gap: 2,
    minHeight: 48,
  },
  haramainBtn: {
    marginHorizontal: spacing.md,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
    backgroundColor: MAP_COLORS.PRIMARY_GREEN,
    borderRadius: 12,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  haramainBtnPressed: {
    opacity: 0.85,
  },
  inlineLegend: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
    justifyContent: 'center',
  },
  legendChip: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  mapShell: {
    flex: 1,
    marginTop: spacing.xs,
    position: 'relative',
    backgroundColor: '#e8e8e8',
    minHeight: 280,
  },
  loading: {
    ...StyleSheet.absoluteFill,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.72)',
  },
  errorBanner: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.md,
    right: spacing.md,
    zIndex: 3,
    backgroundColor: '#FEF2F2',
    borderRadius: 10,
    padding: spacing.sm,
  },
  popupAnchor: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.md,
    zIndex: 5,
  },
  toast: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    zIndex: 6,
    backgroundColor: MAP_COLORS.SURFACE,
    borderRadius: 12,
    padding: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  attrRow: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    backgroundColor: MAP_COLORS.SURFACE,
  },
});
