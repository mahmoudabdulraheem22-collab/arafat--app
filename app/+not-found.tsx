import { Link, Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { AppButton } from '@/components/ui/AppButton';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useRouter } from 'expo-router';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: 'غير موجود' }} />
      <View style={styles.container}>
        <AppText variant="title" align="center">
          هذه الشاشة غير موجودة
        </AppText>
        <AppText variant="body" color={colors.text.secondary} align="center">
          تحقق من الرابط أو عد إلى الرئيسية.
        </AppText>
        <AppButton label="الرئيسية" onPress={() => router.replace('/')} />
        <Link href="/" style={styles.link}>
          <AppText variant="label" color={colors.brand.green} align="center">
            عرفات
          </AppText>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.md,
    backgroundColor: colors.background.primary,
  },
  link: {
    marginTop: spacing.xs,
  },
});
