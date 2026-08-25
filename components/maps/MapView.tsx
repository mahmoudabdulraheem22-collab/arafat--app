/**
 * TypeScript resolution fallback (tsc does not pick .web/.native).
 * Metro on web uses MapView.web.tsx; native uses MapView.native.tsx.
 * Do not import WebView here.
 */
import { forwardRef } from 'react';

import type { MapViewHandle, MapViewProps } from './mapViewTypes';

export type { MapViewHandle, MapViewProps } from './mapViewTypes';

export const MapView = forwardRef<MapViewHandle, MapViewProps>(function MapViewFallback(
  _props,
  _ref
) {
  return null;
});
