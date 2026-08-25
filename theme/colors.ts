/**
 * عرفات — visual identity
 * Deep Islamic green, warm ivory, restrained gold.
 */
export const colors = {
  brand: {
    green: '#0B5F3A',
    greenDark: '#08472C',
    greenMuted: '#1A7A4C',
    greenSoft: '#E6F2EB',
    gold: '#C4A35A',
    goldSoft: '#F5EDD8',
    goldDark: '#9A7B2F',
  },
  background: {
    primary: '#F7F3EB',
    secondary: '#FFFDF8',
    elevated: '#FFFFFF',
    overlay: 'rgba(8, 71, 44, 0.48)',
  },
  text: {
    primary: '#1A2E24',
    secondary: '#5C6B63',
    muted: '#8A968F',
    inverse: '#FFFDF8',
    link: '#0B5F3A',
  },
  border: {
    subtle: '#E5DFD2',
    strong: '#D0C8B6',
    focus: '#C4A35A',
  },
  status: {
    success: '#1A7A4C',
    warning: '#B8860B',
    danger: '#B54A3A',
    info: '#2F6B8A',
  },
  prayer: {
    upcoming: '#0B5F3A',
    passed: '#8A968F',
  },
  tabBar: {
    background: '#FFFDF8',
    border: '#E5DFD2',
    active: '#0B5F3A',
    inactive: '#8A968F',
  },
} as const;

export type ColorToken = typeof colors;
