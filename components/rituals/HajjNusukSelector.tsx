import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { HajjNusuk } from '@/types/ritualGuide';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

const OPTIONS: { id: HajjNusuk; titleAr: string; bodyAr: string }[] = [
  {
    id: 'tamattu',
    titleAr: 'التمتع',
    bodyAr: 'عمرة ثم تحلل ثم إحرام بالحج. يلزم الهدي في الجملة، وسعي للعمرة وسعي للحج عادة.',
  },
  {
    id: 'qiran',
    titleAr: 'القران',
    bodyAr: 'إحرام بالعمرة والحج معًا دون تحلل بينهما في الصورة المعتادة، مع الهدي في الجملة.',
  },
  {
    id: 'ifrad',
    titleAr: 'الإفراد',
    bodyAr: 'إحرام بالحج وحده. لا يلزم هدي التمتع/القران في الجملة.',
  },
];

type Props = {
  value: HajjNusuk | null;
  onChange: (nusuk: HajjNusuk) => void;
};

export function HajjNusukSelector({ value, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      <AppText variant="subtitle">اختر نوع نسكك</AppText>
      <AppText variant="caption" color={colors.text.secondary}>
        تختلف بعض الأحكام كالهدي والسعي بحسب النسك. الاختيار يُحفظ على جهازك.
      </AppText>
      {OPTIONS.map((opt) => {
        const selected = value === opt.id;
        return (
          <Pressable
            key={opt.id}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onChange(opt.id)}
            style={({ pressed }) => [pressed && styles.pressed]}>
            <Card tone={selected ? 'green' : 'default'} elevated={selected}>
              <View style={styles.row}>
                <View
                  style={[styles.radio, selected && styles.radioOn]}
                  accessibilityElementsHidden
                />
                <View style={styles.text}>
                  <AppText variant="bodyMedium">{opt.titleAr}</AppText>
                  <AppText variant="caption" color={colors.text.secondary}>
                    {opt.bodyAr}
                  </AppText>
                </View>
              </View>
            </Card>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row-reverse',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border.strong,
    marginTop: 4,
  },
  radioOn: {
    borderColor: colors.brand.green,
    backgroundColor: colors.brand.green,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  pressed: {
    opacity: 0.92,
  },
});
