import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { AppText } from '@/components/ui/AppText';
import { AppButton } from '@/components/ui/AppButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type PlaceholderScreenProps = {
  title: string;
  description: string;
  bullets?: string[];
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
};

export function PlaceholderScreen({
  title,
  description,
  bullets = [],
  primaryActionLabel,
  onPrimaryAction,
  icon = 'compass-outline',
}: PlaceholderScreenProps) {
  return (
    <Screen>
      <AppText variant="display">{title}</AppText>
      <AppText variant="body" color={colors.text.secondary}>
        {description}
      </AppText>

      {bullets.length > 0 ? (
        <Card>
          <AppText variant="subtitle" style={styles.listTitle}>
            سيأتي لاحقًا
          </AppText>
          <View style={styles.list}>
            {bullets.map((item) => (
              <View key={item} style={styles.bulletRow}>
                <View style={styles.dot} />
                <AppText variant="body" style={styles.bulletText}>
                  {item}
                </AppText>
              </View>
            ))}
          </View>
          {primaryActionLabel && onPrimaryAction ? (
            <AppButton
              label={primaryActionLabel}
              onPress={onPrimaryAction}
              style={styles.btn}
            />
          ) : null}
        </Card>
      ) : (
        <EmptyState
          title={title}
          description={description}
          icon={icon}
          actionLabel={primaryActionLabel}
          onAction={onPrimaryAction}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  listTitle: {
    marginBottom: spacing.sm,
  },
  list: {
    gap: spacing.sm,
  },
  bulletRow: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 9,
    backgroundColor: colors.brand.gold,
  },
  bulletText: {
    flex: 1,
  },
  btn: {
    marginTop: spacing.md,
  },
});
