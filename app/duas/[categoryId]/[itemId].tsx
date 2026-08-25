import { useState } from 'react';
import { Alert, Share, StyleSheet, View } from 'react-native';
import { Href, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { AppButton } from '@/components/ui/AppButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { ContentKindBadge } from '@/components/duas/ContentKindBadge';
import { DuaPlayerControls } from '@/components/duas/DuaPlayerControls';
import { getDuaItem, getSiblingItems } from '@/data/duas';
import { useDuaAudio } from '@/hooks/useDuaAudio';
import { useDuaFavorite } from '@/hooks/useDuaFavorite';
import { toArabicDigits } from '@/services/prayer';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function DuaItemScreen() {
  const router = useRouter();
  const { categoryId, itemId } = useLocalSearchParams<{
    categoryId: string;
    itemId: string;
  }>();
  const [copied, setCopied] = useState(false);

  const item = getDuaItem(itemId ?? '');
  const siblings = getSiblingItems(categoryId ?? '', itemId ?? '');
  const audio = useDuaAudio(item ?? null);
  const favorite = useDuaFavorite(itemId ?? '');

  if (!item || item.categoryId !== categoryId) {
    return (
      <Screen>
        <EmptyState
          title="العنصر غير موجود"
          description="عد إلى التصنيف واختر عنصرًا من القائمة."
          icon="alert-circle-outline"
        />
      </Screen>
    );
  }

  const sharePayload = [item.titleAr, item.textAr, item.sourceAr]
    .filter(Boolean)
    .join('\n\n');

  async function onCopy() {
    await Clipboard.setStringAsync(sharePayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function onShare() {
    try {
      await Share.share({ message: sharePayload });
    } catch {
      Alert.alert('تعذّرت المشاركة', 'حاول مرة أخرى.');
    }
  }

  return (
    <>
      <Stack.Screen options={{ title: item.titleAr }} />
      <Screen>
        <View style={styles.header}>
          <ContentKindBadge kind={item.kind} />
          <AppText variant="title">{item.titleAr}</AppText>
          {item.occasionAr ? (
            <AppText variant="body" color={colors.text.secondary}>
              {item.occasionAr}
            </AppText>
          ) : null}
        </View>

        <View style={styles.textBlock}>
          <AppText variant="label" color={colors.brand.greenMuted}>
            النص
          </AppText>
          <AppText
            variant="dua"
            style={[
              styles.duaText,
              item.kind === 'guidance' || item.kind === 'general_allowed'
                ? styles.guidanceText
                : null,
            ]}>
            {item.textAr}
          </AppText>
        </View>

        <Card elevated={false}>
          <AppText variant="label">المصدر / المرجع</AppText>
          <AppText variant="body" color={colors.text.secondary}>
            {item.sourceAr ?? 'لا يوجد مصدر معروض.'}
          </AppText>
          {item.repetitionCount != null ? (
            <AppText variant="bodyMedium" color={colors.brand.green} style={styles.meta}>
              التكرار: {toArabicDigits(item.repetitionCount)}
              {item.repetitionNoteAr ? `\n${item.repetitionNoteAr}` : ''}
            </AppText>
          ) : item.repetitionNoteAr ? (
            <AppText variant="caption" color={colors.text.secondary} style={styles.meta}>
              {item.repetitionNoteAr}
            </AppText>
          ) : null}
        </Card>

        <View style={styles.actions}>
          <AppButton
            label={copied ? 'تم النسخ' : 'نسخ النص'}
            variant="secondary"
            onPress={onCopy}
            style={styles.actionBtn}
          />
          <AppButton
            label="مشاركة"
            variant="gold"
            onPress={onShare}
            style={styles.actionBtn}
          />
        </View>
        <AppButton
          label={favorite.favorited ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
          variant={favorite.favorited ? 'gold' : 'secondary'}
          onPress={() => void favorite.toggle()}
        />

        <DuaPlayerControls
          isPlaying={audio.isPlaying}
          isLoading={audio.isLoading}
          isDownloaded={audio.isDownloaded}
          isDownloading={audio.isDownloading}
          speed={audio.speed}
          canGoPrevious={!!siblings.previous}
          canGoNext={!!siblings.next}
          onPlayPause={audio.playPause}
          onPrevious={() => {
            if (siblings.previous) {
              router.replace(`/duas/${categoryId}/${siblings.previous.id}` as Href);
            }
          }}
          onNext={() => {
            if (siblings.next) {
              router.replace(`/duas/${categoryId}/${siblings.next.id}` as Href);
            }
          }}
          onCycleSpeed={audio.cycleSpeed}
          onDownload={audio.download}
        />

        {audio.errorAr ? (
          <AppText variant="caption" color={colors.status.danger} align="center">
            {audio.errorAr}
          </AppText>
        ) : null}

        <AppText variant="caption" color={colors.text.muted} align="center">
          النص والمصدر متاحان دون اتصال. التسجيل الصوتي يُضاف عند اكتمال الترخيص.
        </AppText>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs,
  },
  textBlock: {
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  duaText: {
    fontSize: 26,
    lineHeight: 44,
  },
  guidanceText: {
    fontSize: 20,
    lineHeight: 34,
    fontFamily: 'Cairo_400Regular',
  },
  meta: {
    marginTop: spacing.sm,
  },
  actions: {
    flexDirection: 'row-reverse',
    gap: spacing.sm,
  },
  actionBtn: {
    flex: 1,
  },
});
