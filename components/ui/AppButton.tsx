import {
  Pressable,
  StyleSheet,
  ViewStyle,
  ActivityIndicator,
  StyleProp,
} from 'react-native';

import { colors } from '@/theme/colors';
import { radii, spacing, layout } from '@/theme/spacing';
import { AppText } from './AppText';

type AppButtonVariant = 'primary' | 'secondary' | 'ghost' | 'gold';

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: AppButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
};

const variantStyles: Record<
  AppButtonVariant,
  { container: ViewStyle; labelColor: string }
> = {
  primary: {
    container: { backgroundColor: colors.brand.green },
    labelColor: colors.text.inverse,
  },
  secondary: {
    container: {
      backgroundColor: colors.background.elevated,
      borderWidth: 1,
      borderColor: colors.border.strong,
    },
    labelColor: colors.text.primary,
  },
  ghost: {
    container: { backgroundColor: 'transparent' },
    labelColor: colors.brand.green,
  },
  gold: {
    container: { backgroundColor: colors.brand.gold },
    labelColor: colors.text.primary,
  },
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  accessibilityHint,
}: AppButtonProps) {
  const palette = variantStyles[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        palette.container,
        (disabled || loading) && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={palette.labelColor} />
      ) : (
        <AppText variant="button" color={palette.labelColor} align="center">
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: layout.minTouchTarget,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.88,
  },
});
