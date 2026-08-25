export { colors } from './colors';
export { fontFamilies, typography } from './typography';
export { spacing, radii, hitSlop, layout } from './spacing';
export { shadows } from './shadows';

import { colors } from './colors';
import { radii } from './spacing';
import { typography } from './typography';
import { shadows } from './shadows';
import { spacing, layout } from './spacing';

export const theme = {
  colors,
  typography,
  spacing,
  radii,
  shadows,
  layout,
} as const;

export type AppTheme = typeof theme;
