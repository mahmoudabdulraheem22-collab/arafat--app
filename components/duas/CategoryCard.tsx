import { Pressable, StyleSheet, View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { DuaCategory } from '@/types/dua';
import { colors } from '@/theme/colors';
import { layout, radii, spacing } from '@/theme/spacing';

const iconMap: Record<DuaCategory['icon'], keyof typeof Ionicons.glyphMap> = {
  book: 'book-outline',
  sunny: 'sunny-outline',
  moon: 'moon-outline',
  checkmark: 'checkmark-circle-outline',
  heart: 'heart-outline',
  document: 'document-text-outline',
  star: 'star-outline',
  sparkles: 'sparkles-outline',
};

type CategoryCardProps = {
  category: DuaCategory;
  itemCount: number;
};

export function CategoryCard({ category, itemCount }: CategoryCardProps) {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={category.titleAr}
      accessibilityHint={category.descriptionAr}
      onPress={() => router.push(`/duas/${category.id}` as Href)}
      style={({ pressed }) => [pressed && styles.pressed]}>
      <Card>
        <View style={styles.row}>
          <View style={styles.iconWrap}>
            <Ionicons
              name={iconMap[category.icon]}
              size={24}
              color={colors.brand.green}
            />
          </View>
          <View style={styles.text}>
            <AppText variant="subtitle">{category.titleAr}</AppText>
            <AppText variant="caption" color={colors.text.secondary} numberOfLines={2}>
              {category.descriptionAr}
            </AppText>
            <AppText variant="label" color={colors.brand.goldDark}>
              {itemCount} عنصر
            </AppText>
          </View>
          <Ionicons name="chevron-back" size={20} color={colors.text.muted} />
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconWrap: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    borderRadius: radii.md,
    backgroundColor: colors.brand.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: 2,
  },
  pressed: {
    opacity: 0.92,
  },
});
