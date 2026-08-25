import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { MAP_COLORS } from '@/constants/mapColors';
import { radii, spacing } from '@/theme/spacing';

type MapFloatingControlsProps = {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onMyLocation: () => void;
  onLegend: () => void;
  locating?: boolean;
};

export function MapFloatingControls({
  onZoomIn,
  onZoomOut,
  onMyLocation,
  onLegend,
  locating,
}: MapFloatingControlsProps) {
  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <Pressable
        onPress={onLegend}
        style={styles.legendBtn}
        accessibilityRole="button"
        accessibilityLabel="دليل الخريطة">
        <Ionicons name="color-palette-outline" size={18} color={MAP_COLORS.PRIMARY_GREEN} />
        <AppText variant="caption" color={MAP_COLORS.PRIMARY_GREEN}>
          دليل الخريطة
        </AppText>
      </Pressable>

      <View style={styles.stack}>
        <Pressable
          onPress={onZoomIn}
          style={styles.fab}
          accessibilityRole="button"
          accessibilityLabel="تكبير">
          <Ionicons name="add" size={22} color={MAP_COLORS.TEXT_PRIMARY} />
        </Pressable>
        <Pressable
          onPress={onZoomOut}
          style={styles.fab}
          accessibilityRole="button"
          accessibilityLabel="تصغير">
          <Ionicons name="remove" size={22} color={MAP_COLORS.TEXT_PRIMARY} />
        </Pressable>
        <Pressable
          onPress={onMyLocation}
          style={[styles.fab, styles.myLocation]}
          accessibilityRole="button"
          accessibilityLabel="موقعي"
          disabled={locating}>
          <Ionicons
            name="locate"
            size={22}
            color={locating ? MAP_COLORS.TEXT_SECONDARY : MAP_COLORS.BLUE}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: spacing.md,
    pointerEvents: 'box-none',
  },
  legendBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    backgroundColor: MAP_COLORS.SURFACE,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    minHeight: 40,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    alignSelf: 'flex-end',
  },
  stack: {
    gap: spacing.xs,
    alignSelf: 'flex-start',
    marginBottom: spacing.huge,
  },
  fab: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: MAP_COLORS.SURFACE,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  myLocation: {
    borderWidth: 1.5,
    borderColor: MAP_COLORS.BLUE,
  },
});
