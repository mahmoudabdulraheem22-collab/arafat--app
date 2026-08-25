import { TextStyle } from 'react-native';

import { colors } from './colors';

export const fontFamilies = {
  /** UI / body — modern Arabic */
  sans: 'Cairo_400Regular',
  sansMedium: 'Cairo_500Medium',
  sansSemiBold: 'Cairo_600SemiBold',
  sansBold: 'Cairo_700Bold',
  /** Display / duas / brand moments */
  serif: 'Amiri_400Regular',
  serifBold: 'Amiri_700Bold',
} as const;

type TypographyStyle = Pick<
  TextStyle,
  'fontFamily' | 'fontSize' | 'lineHeight' | 'letterSpacing' | 'color' | 'textAlign' | 'writingDirection'
>;

const baseAlign: Pick<TextStyle, 'textAlign' | 'writingDirection'> = {
  textAlign: 'right',
  writingDirection: 'rtl',
};

export const typography = {
  brand: {
    ...baseAlign,
    fontFamily: fontFamilies.serifBold,
    fontSize: 34,
    lineHeight: 48,
    color: colors.brand.green,
  } satisfies TypographyStyle,
  display: {
    ...baseAlign,
    fontFamily: fontFamilies.sansBold,
    fontSize: 28,
    lineHeight: 38,
    color: colors.text.primary,
  } satisfies TypographyStyle,
  title: {
    ...baseAlign,
    fontFamily: fontFamilies.sansBold,
    fontSize: 22,
    lineHeight: 32,
    color: colors.text.primary,
  } satisfies TypographyStyle,
  subtitle: {
    ...baseAlign,
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 18,
    lineHeight: 28,
    color: colors.text.primary,
  } satisfies TypographyStyle,
  body: {
    ...baseAlign,
    fontFamily: fontFamilies.sans,
    fontSize: 16,
    lineHeight: 26,
    color: colors.text.primary,
  } satisfies TypographyStyle,
  bodyMedium: {
    ...baseAlign,
    fontFamily: fontFamilies.sansMedium,
    fontSize: 16,
    lineHeight: 26,
    color: colors.text.primary,
  } satisfies TypographyStyle,
  caption: {
    ...baseAlign,
    fontFamily: fontFamilies.sans,
    fontSize: 13,
    lineHeight: 20,
    color: colors.text.secondary,
  } satisfies TypographyStyle,
  label: {
    ...baseAlign,
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 13,
    lineHeight: 20,
    color: colors.text.secondary,
  } satisfies TypographyStyle,
  dua: {
    ...baseAlign,
    fontFamily: fontFamilies.serif,
    fontSize: 22,
    lineHeight: 38,
    color: colors.text.primary,
  } satisfies TypographyStyle,
  button: {
    ...baseAlign,
    fontFamily: fontFamilies.sansSemiBold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.text.inverse,
  } satisfies TypographyStyle,
  tab: {
    fontFamily: fontFamilies.sansMedium,
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
  } satisfies TypographyStyle,
} as const;

export type TypographyVariant = keyof typeof typography;
