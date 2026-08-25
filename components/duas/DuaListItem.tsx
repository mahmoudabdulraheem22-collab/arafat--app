import { Pressable, StyleSheet, View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { ContentKindBadge } from '@/components/duas/ContentKindBadge';
import { DuaItem } from '@/types/dua';
import { toArabicDigits } from '@/services/prayer';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type DuaListItemProps = {
  item: DuaItem;
  categoryId: string;
};

export function DuaListItem({ item, categoryId }: DuaListItemProps) {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={item.titleAr}
      onPress={() => router.push(`/duas/${categoryId}/${item.id}` as Href)}
      style={({ pressed }) => [pressed && styles.pressed]}>
      <Card elevated={false}>
        <View style={styles.row}>
          <View style={styles.text}>
            <ContentKindBadge kind={item.kind} />
            <AppText variant="bodyMedium">{item.titleAr}</AppText>
            {item.occasionAr ? (
              <AppText variant="caption" color={colors.text.secondary} numberOfLines={2}>
                {item.occasionAr}
              </AppText>
            ) : null}
            {item.repetitionCount != null ? (
              <AppText variant="caption" color={colors.brand.greenMuted}>
                التكرار: {toArabicDigits(item.repetitionCount)}
                {item.repetitionNoteAr ? ` — ${item.repetitionNoteAr}` : ''}
              </AppText>
            ) : null}
          </View>
          <Ionicons name="chevron-back" size={18} color={colors.text.muted} />
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.sm,
  },
  text: {
    flex: 1,
    gap: spacing.xxs,
  },
  pressed: {
    opacity: 0.9,
  },
});
