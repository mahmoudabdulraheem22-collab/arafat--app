import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { LEGEND_ENTRIES, MAP_COLORS } from '@/constants/mapColors';
import { radii, spacing } from '@/theme/spacing';

type MapLegendSheetProps = {
  visible: boolean;
  onClose: () => void;
};

export function MapLegendSheet({ visible, onClose }: MapLegendSheetProps) {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="إغلاق الدليل" />
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <AppText variant="subtitle" color={MAP_COLORS.TEXT_PRIMARY} align="center">
          دليل الخريطة
        </AppText>
        <AppText variant="caption" color={MAP_COLORS.TEXT_SECONDARY} align="center">
          الألوان للتمييز البصري بين المجموعات فقط — وليست أحكامًا شرعية
        </AppText>
        <View style={styles.list}>
          {LEGEND_ENTRIES.map((entry) => (
            <View key={entry.key} style={styles.row}>
              <AppText variant="body" color={MAP_COLORS.TEXT_PRIMARY} style={styles.label}>
                {entry.labelAr}
              </AppText>
              <View style={[styles.swatch, { backgroundColor: entry.color }]} />
            </View>
          ))}
        </View>
        <Pressable
          onPress={onClose}
          style={styles.close}
          accessibilityRole="button"
          accessibilityLabel="إغلاق">
          <AppText variant="button" color={MAP_COLORS.PRIMARY_GREEN} align="center">
            إغلاق
          </AppText>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  sheet: {
    backgroundColor: MAP_COLORS.SURFACE,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
    maxHeight: '70%',
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1D5DB',
    marginBottom: spacing.xs,
  },
  list: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 40,
  },
  swatch: {
    width: 22,
    height: 22,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: MAP_COLORS.WHITE,
  },
  label: {
    flex: 1,
    textAlign: 'right',
  },
  close: {
    marginTop: spacing.md,
    minHeight: 48,
    justifyContent: 'center',
    backgroundColor: MAP_COLORS.SOFT_GREEN,
    borderRadius: radii.md,
  },
});
