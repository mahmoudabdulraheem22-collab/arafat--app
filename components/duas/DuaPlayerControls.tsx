import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { PlaybackSpeed } from '@/hooks/useDuaAudio';
import { colors } from '@/theme/colors';
import { layout, radii, spacing } from '@/theme/spacing';

type DuaPlayerControlsProps = {
  isPlaying: boolean;
  isLoading: boolean;
  isDownloaded: boolean;
  isDownloading: boolean;
  speed: PlaybackSpeed;
  canGoPrevious: boolean;
  canGoNext: boolean;
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onCycleSpeed: () => void;
  onDownload: () => void;
};

function ControlButton({
  label,
  icon,
  onPress,
  disabled,
  primary,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  disabled?: boolean;
  primary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        primary && styles.btnPrimary,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}>
      <Ionicons
        name={icon}
        size={22}
        color={primary ? colors.text.inverse : colors.brand.green}
      />
      <AppText
        variant="caption"
        color={primary ? colors.text.inverse : colors.text.primary}
        align="center">
        {label}
      </AppText>
    </Pressable>
  );
}

export function DuaPlayerControls({
  isPlaying,
  isLoading,
  isDownloaded,
  isDownloading,
  speed,
  canGoPrevious,
  canGoNext,
  onPlayPause,
  onPrevious,
  onNext,
  onCycleSpeed,
  onDownload,
}: DuaPlayerControlsProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <ControlButton
          label="السابق"
          icon="play-skip-forward-outline"
          onPress={onPrevious}
          disabled={!canGoPrevious}
        />
        {isLoading ? (
          <View style={[styles.btn, styles.btnPrimary]}>
            <ActivityIndicator color={colors.text.inverse} />
            <AppText variant="caption" color={colors.text.inverse} align="center">
              جاري التحميل
            </AppText>
          </View>
        ) : (
          <ControlButton
            label={isPlaying ? 'إيقاف' : 'تشغيل'}
            icon={isPlaying ? 'pause' : 'play'}
            onPress={onPlayPause}
            primary
          />
        )}
        <ControlButton
          label="التالي"
          icon="play-skip-back-outline"
          onPress={onNext}
          disabled={!canGoNext}
        />
      </View>

      <View style={styles.row}>
        <ControlButton
          label={`${speed}×`}
          icon="speedometer-outline"
          onPress={onCycleSpeed}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="تحميل للاستماع بدون إنترنت"
          disabled={isDownloading || isDownloaded}
          onPress={onDownload}
          style={({ pressed }) => [
            styles.downloadBtn,
            (isDownloading || isDownloaded) && styles.disabled,
            pressed && !isDownloading && !isDownloaded && styles.pressed,
          ]}>
          {isDownloading ? (
            <ActivityIndicator color={colors.brand.green} />
          ) : (
            <Ionicons
              name={isDownloaded ? 'checkmark-circle' : 'download-outline'}
              size={22}
              color={colors.brand.green}
            />
          )}
          <AppText variant="bodyMedium" color={colors.brand.green} style={styles.downloadLabel}>
            {isDownloaded
              ? 'محمّل للاستماع دون إنترنت'
              : 'تحميل للاستماع بدون إنترنت'}
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row-reverse',
    gap: spacing.sm,
    alignItems: 'stretch',
  },
  btn: {
    flex: 1,
    minHeight: layout.minTouchTarget + 8,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    backgroundColor: colors.background.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  btnPrimary: {
    backgroundColor: colors.brand.green,
    borderColor: colors.brand.green,
  },
  downloadBtn: {
    flex: 2,
    minHeight: layout.minTouchTarget,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.brand.gold,
    backgroundColor: colors.brand.goldSoft,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  downloadLabel: {
    flexShrink: 1,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.88,
  },
});
