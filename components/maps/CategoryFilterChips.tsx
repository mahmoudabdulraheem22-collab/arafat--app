import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { CATEGORY_LABELS_AR, getMarkerColor, MAP_COLORS } from '@/constants/mapColors';
import { PlaceCategory } from '@/types/maps';
import { radii, spacing } from '@/theme/spacing';

type CategoryFilterChipsProps = {
  available: PlaceCategory[];
  selected: PlaceCategory[];
  onToggle: (category: PlaceCategory) => void;
};

export function CategoryFilterChips({
  available,
  selected,
  onToggle,
}: CategoryFilterChipsProps) {
  if (available.length === 0) return null;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      style={styles.scroll}>
      {available.map((category) => {
        const active = selected.includes(category);
        const color = getMarkerColor(category);
        return (
          <Pressable
            key={category}
            onPress={() => onToggle(category)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[
              styles.chip,
              {
                backgroundColor: active ? color : MAP_COLORS.SURFACE,
                borderColor: color,
              },
            ]}>
            <AppText
              variant="caption"
              color={active ? MAP_COLORS.WHITE : color}
              numberOfLines={1}>
              {CATEGORY_LABELS_AR[category] ?? category}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
  },
  row: {
    flexDirection: 'row-reverse',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
  },
  chip: {
    minHeight: 36,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
