import { StyleSheet, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { DuaListItem } from '@/components/duas/DuaListItem';
import { getDuaCategory, getItemsByCategory } from '@/data/duas';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function DuaCategoryScreen() {
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();
  const category = getDuaCategory(categoryId ?? '');
  const items = getItemsByCategory(categoryId ?? '');
  const isManasik = category?.id === 'manasik';

  if (!category) {
    return (
      <Screen>
        <EmptyState
          title="التصنيف غير موجود"
          description="تحقق من الرابط أو عد إلى مكتبة الأدعية."
          icon="alert-circle-outline"
        />
      </Screen>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: category.titleAr }} />
      <Screen>
        <AppText variant="title">{category.titleAr}</AppText>
        <AppText variant="body" color={colors.text.secondary}>
          {category.descriptionAr}
        </AppText>

        {isManasik ? (
          <Card tone="gold">
            <AppText variant="caption" color={colors.text.secondary}>
              مرتّبة حسب تسلسل النسك. ما لم يثبت دعاء مخصوص وُضِّح ذلك صراحة، دون أدعية أشواط
              مخترَعة. للنصوص الطويلة افتح التفاصيل للقراءة المريحة.
            </AppText>
          </Card>
        ) : null}

        <View style={styles.list}>
          {items.map((item) => (
            <DuaListItem key={item.id} item={item} categoryId={category.id} />
          ))}
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
  },
});
