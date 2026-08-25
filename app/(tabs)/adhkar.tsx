import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { CategoryCard } from '@/components/duas/CategoryCard';
import { duaCategories, getItemsByCategory } from '@/data/duas';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function AdhkarTabScreen() {
  const categories = [...duaCategories].sort((a, b) => a.order - b.order);

  return (
    <Screen>
      <AppText variant="display">أذكاري</AppText>
      <AppText variant="body" color={colors.text.secondary}>
        أذكار وأدعية بنصوص ثابتة ومراجع ظاهرة. النص داخل التطبيق دون اتصال، والصوت المرخّص
        يُضاف عند جاهزيته.
      </AppText>

      <View style={styles.list}>
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            itemCount={getItemsByCategory(category.id).length}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
  },
});
