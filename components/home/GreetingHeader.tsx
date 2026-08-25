import { View, StyleSheet, Image } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { APP_LOGO, APP_NAME_AR, APP_TAGLINE_AR } from '@/constants/app';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type GreetingHeaderProps = {
  headlineAr: string;
};

export function GreetingHeader({ headlineAr }: GreetingHeaderProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.brandRow}>
        <Image
          source={APP_LOGO}
          style={styles.logo}
          accessibilityLabel={APP_NAME_AR}
          resizeMode="contain"
        />
        <View style={styles.brandText}>
          <AppText variant="brand" accessibilityRole="header">
            {APP_NAME_AR}
          </AppText>
          <AppText variant="caption" color={colors.brand.goldDark}>
            {APP_TAGLINE_AR}
          </AppText>
        </View>
      </View>
      <AppText variant="title" style={styles.greeting}>
        {headlineAr}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.xxs,
    paddingTop: spacing.xs,
  },
  brandRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.md,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 16,
  },
  brandText: {
    flex: 1,
    gap: 2,
  },
  greeting: {
    marginTop: spacing.sm,
  },
});
