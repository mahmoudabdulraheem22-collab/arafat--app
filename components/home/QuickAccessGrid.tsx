import { View, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { QuickAccessItem } from '@/data/home/demo';
import { colors } from '@/theme/colors';
import { radii, spacing, layout } from '@/theme/spacing';
import { shadows } from '@/theme/shadows';

const COPY = {
  title: 'وصول سريع',
  subtitle: 'أساسيات رحلتك في لمسة',
} as const;

const iconMap: Record<QuickAccessItem['icon'], keyof typeof Ionicons.glyphMap> = {
  book: 'book-outline',
  map: 'map-outline',
  chatbubbles: 'chatbubbles-outline',
  heart: 'heart-outline',
  time: 'time-outline',
};

const toneStyles = {
  green: { bg: colors.brand.greenSoft, icon: colors.brand.green },
  gold: { bg: colors.brand.goldSoft, icon: colors.brand.goldDark },
  ivory: { bg: colors.background.elevated, icon: colors.brand.greenMuted },
};

type QuickAccessGridProps = {
  items: QuickAccessItem[];
};

export function QuickAccessGrid({ items }: QuickAccessGridProps) {
  const router = useRouter();

  return (
    <View style={styles.wrap}>
      <SectionHeader title={COPY.title} subtitle={COPY.subtitle} />
      <View style={styles.grid}>
        {items.map((item) => {
          const tone = toneStyles[item.tone];
          return (
            <Pressable
              key={item.id}
              onPress={() => router.push(item.href)}
              accessibilityRole="button"
              accessibilityLabel={item.titleAr}
              accessibilityHint={item.subtitleAr}
              style={({ pressed }) => [
                styles.card,
                { backgroundColor: tone.bg },
                pressed && styles.pressed,
              ]}>
              <View
                style={[
                  styles.iconWrap,
                  { backgroundColor: colors.background.elevated },
                ]}>
                <Ionicons
                  name={iconMap[item.icon]}
                  size={22}
                  color={tone.icon}
                />
              </View>
              <AppText variant="bodyMedium">{item.titleAr}</AppText>
              <AppText variant="caption" numberOfLines={2}>
                {item.subtitleAr}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  grid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  card: {
    width: '47.5%',
    minHeight: 120,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    ...shadows.card,
  },
  iconWrap: {
    width: layout.minTouchTarget - 8,
    height: layout.minTouchTarget - 8,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});
