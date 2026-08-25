import type {
  MapCamera,
  MapCoordinates,
  MapJourneyRegion,
  MapLatLngBounds,
  MapPlace,
} from '@/types/maps';

export type MapViewHandle = {
  flyTo: (camera: MapCamera) => void;
  zoomBy: (delta: number) => void;
  fitBounds: (bounds: MapLatLngBounds, padding?: number) => void;
};

export type MapViewProps = {
  places: MapPlace[];
  /** Active region tab — colors markers visually (not rulings) */
  activeRegion: MapJourneyRegion;
  initialCamera: MapCamera;
  selectedPlaceId?: string | null;
  userLocation?: MapCoordinates | null;
  onMarkerPress?: (placeId: string) => void;
  onCameraChange?: (camera: MapCamera) => void;
  onReady?: () => void;
  onError?: (message: string) => void;
};

/** @deprecated Use MapViewHandle */
export type LeafletMapHandle = MapViewHandle;
