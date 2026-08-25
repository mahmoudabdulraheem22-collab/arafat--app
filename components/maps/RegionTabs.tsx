import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { MAP_COLORS } from '@/constants/mapColors';
import { MAP_REGIONS } from '@/data/maps/regions';
import { MapJourneyRegion } from '@/types/maps';
import { radii, spacing } from '@/theme/spacing';

type RegionTabsProps = {
  value: MapJourneyRegion;
  onChange: (region: MapJourneyRegion) => void;
};

/** Three region tabs only — change center/zoom/markers, never remount Leaflet. */
export function RegionTabs({ value, onChange }: RegionTabsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      style={styles.scroll}>
      {MAP_REGIONS.map((tab) => {
        const selected = tab.id === value;
        return (
          <Pressable
            key={tab.id}
            onPress={() => onChange(tab.id)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={[styles.tab, selected ? styles.tabSelected : styles.tabIdle]}>
            <AppText
              variant="label"
              color={selected ? MAP_COLORS.WHITE : MAP_COLORS.PRIMARY_GREEN}
              numberOfLines={1}>
              {tab.titleAr}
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
    paddingVertical: spacing.xs,
  },
  tab: {
    minHeight: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radii.pill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabSelected: {
    backgroundColor: MAP_COLORS.PRIMARY_GREEN,
  },
  tabIdle: {
    backgroundColor: MAP_COLORS.SOFT_GREEN,
  },
});
