import { Linking, Platform } from 'react-native';

import { MapPlace, NavigationResult } from '@/types/maps';

/**
 * Opens the destination in an external maps app / OSM page.
 * Does NOT invent turn-by-turn or straight-line "مسار" routing inside the app.
 */
export const NavigationService = {
  isRoutingAvailable(): boolean {
    return false;
  },

  buildDestinationUrls(place: MapPlace): string[] {
    const { latitude, longitude } = place;
    const label = encodeURIComponent(place.nameAr);
    const osm = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=18/${latitude}/${longitude}`;

    if (Platform.OS === 'ios') {
      return [
        `maps:?q=${latitude},${longitude}&ll=${latitude},${longitude}`,
        `http://maps.apple.com/?daddr=${latitude},${longitude}&q=${label}`,
        osm,
      ];
    }
    if (Platform.OS === 'android') {
      return [
        `geo:${latitude},${longitude}?q=${latitude},${longitude}(${label})`,
        osm,
      ];
    }
    return [osm];
  },

  async navigateToPlace(place: MapPlace): Promise<NavigationResult> {
    if (
      !Number.isFinite(place.latitude) ||
      !Number.isFinite(place.longitude) ||
      (place.latitude === 0 && place.longitude === 0)
    ) {
      return {
        ok: false,
        messageAr: 'إحداثيات هذا الموقع غير متاحة للاتجاهات.',
      };
    }

    const urls = this.buildDestinationUrls(place);
    for (const url of urls) {
      try {
        const supported = await Linking.canOpenURL(url);
        if (supported) {
          await Linking.openURL(url);
          return {
            ok: true,
            messageAr: 'تم فتح تطبيق الخرائط للاتجاه إلى الموقع.',
          };
        }
      } catch {
        // try next
      }
    }

    try {
      await Linking.openURL(urls[urls.length - 1]);
      return {
        ok: true,
        messageAr: 'تم فتح خريطة الوجهة خارج التطبيق.',
      };
    } catch {
      return {
        ok: false,
        messageAr: 'تعذّر فتح تطبيق الاتجاهات. استخدم OpenStreetMap يدويًا.',
      };
    }
  },

  getUnavailableMessage(): string {
    return 'التوجيه التفصيلي داخل التطبيق غير متاح؛ يُفتح الوجهة في تطبيق خرائط خارجي.';
  },
};
