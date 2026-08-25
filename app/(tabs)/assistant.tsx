import { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Pressable,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import {
  AI_DISCLAIMER_AR,
  aiProvider,
  AssistantMessage,
} from '@/services/ai/aiProvider';
import { colors } from '@/theme/colors';
import { radii, spacing, layout } from '@/theme/spacing';
import { fontFamilies } from '@/theme/typography';

const suggestions = [
  'ما الخطوة التالية في العمرة؟',
  'أين موقع الجمرات؟',
  'ذكّرني بدعاء الطواف',
  'كيف أستعد لصلاة العصر؟',
];

export default function AssistantScreen() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      contentAr:
        'مرحبًا، أنا رفيقك في عرفات. أجيب من محتوى التطبيق: المناسك، الأذكار، الصلاة، والخريطة. اسأل مثلًا: ما الخطوة التالية؟',
      createdAt: new Date().toISOString(),
    },
  ]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMessage: AssistantMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      contentAr: trimmed,
      createdAt: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const response = await aiProvider.send({ messages: nextMessages });
      setMessages((prev) => [...prev, response.message]);
    } catch {
      setError('تعذّر الرد. حاول مرة أخرى.');
    } finally {
      setLoading(false);
    }
  }

  async function retryLast() {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUser || loading) return;
    setLoading(true);
    setError(null);
    try {
      const response = await aiProvider.send({ messages });
      setMessages((prev) => [...prev, response.message]);
    } catch {
      setError('تعذّر الرد. حاول مرة أخرى.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={8}>
        <View style={styles.header}>
          <AppText variant="display">عرفات</AppText>
          <AppText variant="caption" color={colors.text.secondary}>
            {AI_DISCLAIMER_AR}
          </AppText>
        </View>

        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          inverted={false}
          ListFooterComponent={
            loading ? (
              <Card style={styles.bubbleAssistant}>
                <AppText variant="caption">جاري الكتابة…</AppText>
              </Card>
            ) : null
          }
          renderItem={({ item }) => (
            <View
              style={[
                styles.bubble,
                item.role === 'user' ? styles.bubbleUser : styles.bubbleAssistant,
              ]}>
              <AppText
                variant="body"
                color={item.role === 'user' ? colors.text.inverse : colors.text.primary}>
                {item.contentAr}
              </AppText>
            </View>
          )}
        />

        {error ? (
          <Pressable onPress={() => void retryLast()}>
            <AppText variant="caption" color={colors.status.danger} style={styles.error}>
              {error} — اضغط لإعادة المحاولة
            </AppText>
          </Pressable>
        ) : null}

        <View style={styles.chips}>
          {suggestions.map((chip) => (
            <Pressable
              key={chip}
              onPress={() => sendMessage(chip)}
              accessibilityRole="button"
              style={styles.chip}>
              <AppText variant="label" color={colors.brand.green}>
                {chip}
              </AppText>
            </Pressable>
          ))}
        </View>

        <View style={styles.composer}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="إرسال"
            disabled={loading || !input.trim()}
            onPress={() => sendMessage(input)}
            style={[styles.sendBtn, (!input.trim() || loading) && styles.sendDisabled]}>
            <AppText variant="label" color={colors.text.inverse} align="center">
              إرسال
            </AppText>
          </Pressable>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="اكتب سؤالك هنا…"
            placeholderTextColor={colors.text.muted}
            style={styles.input}
            multiline
            textAlign="right"
            accessibilityLabel="رسالة المساعد"
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  flex: {
    flex: 1,
  },
  header: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.md,
    gap: spacing.xs,
  },
  list: {
    paddingHorizontal: layout.screenPadding,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  bubble: {
    maxWidth: '88%',
    borderRadius: radii.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  bubbleUser: {
    alignSelf: 'flex-start',
    backgroundColor: colors.brand.green,
  },
  bubbleAssistant: {
    alignSelf: 'flex-end',
    backgroundColor: colors.background.elevated,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  chips: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: spacing.xs,
    paddingHorizontal: layout.screenPadding,
    marginBottom: spacing.sm,
  },
  chip: {
    backgroundColor: colors.brand.greenSoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    minHeight: 40,
    justifyContent: 'center',
  },
  composer: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: layout.screenPadding,
    paddingBottom: spacing.md,
  },
  input: {
    flex: 1,
    minHeight: layout.minTouchTarget,
    maxHeight: 120,
    backgroundColor: colors.background.elevated,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontFamily: fontFamilies.sans,
    fontSize: 16,
    color: colors.text.primary,
    writingDirection: 'rtl',
  },
  sendBtn: {
    minWidth: 72,
    minHeight: layout.minTouchTarget,
    borderRadius: radii.md,
    backgroundColor: colors.brand.green,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  sendDisabled: {
    opacity: 0.45,
  },
  error: {
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
});
