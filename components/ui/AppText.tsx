import { Text, TextProps, StyleSheet } from 'react-native';

import { typography, TypographyVariant } from '@/theme/typography';

type AppTextProps = TextProps & {
  variant?: TypographyVariant;
  color?: string;
  align?: 'right' | 'left' | 'center';
};

export function AppText({
  variant = 'body',
  color,
  align,
  style,
  children,
  ...rest
}: AppTextProps) {
  return (
    <Text
      {...rest}
      style={[
        typography[variant],
        color ? { color } : null,
        align ? { textAlign: align } : null,
        styles.base,
        style,
      ]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    writingDirection: 'rtl',
  },
});
