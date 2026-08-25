import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { AppButton } from '@/components/ui/AppButton';
import {
  CATEGORY_LABELS_AR,
  getPlaceMarkerColor,
  MAP_COLORS,
} from '@/constants/mapColors';
import { journeyRelationLabelAr } from '@/services/maps/mapRuling';
import { MapJourneyRegion, MapPlace } from '@/types/maps';
import { radii, spacing } from '@/theme/spacing';

type PlacePopupCardProps = {
  place: MapPlace;
  activeRegion?: MapJourneyRegion;
  distanceLabel?: string | null;
  onClose: () => void;
  onShowOnMap: () => void;
  onGoHere: () => void;
};

export function PlacePopupCard({
  place,
  activeRegion,
  distanceLabel,
  onClose,
  onShowOnMap,
  onGoHere,
}: PlacePopupCardProps) {
  const accent = getPlaceMarkerColor(place.journeys, activeRegion);
  const categoryLabel = CATEGORY_LABELS_AR[place.category] ?? place.category;
  const journeyText = journeyRelationLabelAr(place);
  const blurb = place.shortDescriptionAr ?? place.descriptionAr;

  return (
    <View style={styles.card} accessibilityRole="summary">
      <View style={[styles.accentBar, { backgroundColor: accent }]} />
      <View style={styles.header}>
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="إغلاق"
          hitSlop={12}
          style={styles.closeBtn}>
          <AppText variant="label" color={MAP_COLORS.TEXT_SECONDARY}>
            ✕
          </AppText>
        </Pressable>
        <View style={styles.titleBlock}>
          <AppText variant="subtitle" color={MAP_COLORS.TEXT_PRIMARY} numberOfLines={2}>
            {place.nameAr}
          </AppText>
          <AppText variant="caption" color={accent}>
            {categoryLabel}
          </AppText>
        </View>
      </View>

      <AppText variant="caption" color={MAP_COLORS.TEXT_SECONDARY} numberOfLines={1}>
        {journeyText}
      </AppText>

      <AppText variant="body" color={MAP_COLORS.TEXT_SECONDARY} numberOfLines={3}>
        {blurb}
      </AppText>

      {distanceLabel ? (
        <AppText variant="caption" color={MAP_COLORS.TEXT_SECONDARY}>
          المسافة: {distanceLabel}
        </AppText>
      ) : null}

      <View style={styles.actions}>
        <AppButton
          label="اعرض على الخريطة"
          variant="primary"
          onPress={onShowOnMap}
          style={styles.btn}
        />
        <AppButton
          label="الاتجاه إلى المكان"
          variant="secondary"
          onPress={onGoHere}
          style={styles.btn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: MAP_COLORS.SURFACE,
    borderRadius: 16,
    padding: spacing.md,
    gap: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
    overflow: 'hidden',
    maxHeight: 280,
  },
  accentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  titleBlock: {
    flex: 1,
    gap: 2,
    alignItems: 'flex-end',
  },
  closeBtn: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
    backgroundColor: MAP_COLORS.SOFT_GREEN,
  },
  actions: {
    flexDirection: 'column',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  btn: {
    width: '100%',
    minHeight: 44,
  },
});
