import * as Location from 'expo-location';

import { MapCoordinates, UserLocationState } from '@/types/maps';

const DENIED_AR =
  'تم رفض إذن الموقع. يمكنك تصفح الخريطة والمواقع بدون GPS.';
const UNAVAILABLE_AR =
  'خدمة الموقع غير متاحة على هذا الجهاز حاليًا.';
const ERROR_AR = 'تعذّر الحصول على موقعك. حاول مرة أخرى.';

/**
 * Foreground-only location. Never requests background permission.
 * Coordinates stay on-device — no network upload.
 */
export const LocationService = {
  async getPermissionStatus(): Promise<Location.PermissionStatus> {
    const { status } = await Location.getForegroundPermissionsAsync();
    return status;
  },

  async requestForeground(): Promise<UserLocationState> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== Location.PermissionStatus.GRANTED) {
        return { status: 'denied', messageAr: DENIED_AR };
      }
      return this.getCurrentPosition();
    } catch {
      return { status: 'error', messageAr: ERROR_AR };
    }
  },

  async getCurrentPosition(): Promise<UserLocationState> {
    try {
      const enabled = await Location.hasServicesEnabledAsync();
      if (!enabled) {
        return { status: 'unavailable', messageAr: UNAVAILABLE_AR };
      }

      const { status } = await Location.getForegroundPermissionsAsync();
      if (status !== Location.PermissionStatus.GRANTED) {
        return { status: 'denied', messageAr: DENIED_AR };
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coords: MapCoordinates = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };

      return {
        status: 'granted',
        coords,
        accuracy: position.coords.accuracy ?? undefined,
      };
    } catch {
      return { status: 'error', messageAr: ERROR_AR };
    }
  },

  /**
   * Haversine distance in meters. Returns null if either side missing.
   */
  distanceMeters(
    from: MapCoordinates | null | undefined,
    to: MapCoordinates | null | undefined
  ): number | null {
    if (!from || !to) return null;
    const R = 6371000;
    const toRad = (d: number) => (d * Math.PI) / 180;
    const dLat = toRad(to.latitude - from.latitude);
    const dLon = toRad(to.longitude - from.longitude);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(from.latitude)) *
        Math.cos(toRad(to.latitude)) *
        Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a));
  },

  formatDistanceAr(meters: number | null): string | null {
    if (meters == null || !Number.isFinite(meters)) return null;
    if (meters < 1000) return `${Math.round(meters)} م`;
    return `${(meters / 1000).toFixed(1)} كم`;
  },
};
