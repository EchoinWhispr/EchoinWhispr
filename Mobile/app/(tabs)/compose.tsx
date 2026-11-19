import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useMutation } from 'convex/react';
import { api } from '@/lib/convex';
import { useAuth } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { palette, spacing, radii, fontSizes } from '@/theme/tokens';
import {
  Send,
  EyeOff,
  Sparkles,
  User,
  ShieldCheck,
  Flame,
  Clock,
  Lock,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function ComposeScreen() {
  const router = useRouter();
  const { isSignedIn } = useAuth();

  const [recipient, setRecipient] = useState('');
  const [content, setContent] = useState('');
  const [mode, setMode] = useState<'target' | 'mystery'>('target');
  const [ttlOption, setTtlOption] = useState<'burn' | '1h' | '24h'>('24h');
  const [loading, setLoading] = useState(false);

  const isMystery = mode === 'mystery';

  const sendWhisper = useMutation(api.whispers.sendWhisper);
  const sendMystery = useMutation(api.mysteryWhispers.sendMysteryWhisper);

  const charLimit = 280;
  const remainingChars = charLimit - content.length;

  const handleSend = async () => {
    if (!isSignedIn) {
      Alert.alert('Authentication Required', 'Please authenticate your node to transmit encrypted whispers.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Authenticate', onPress: () => router.push('/auth/sign-in') },
      ]);
      return;
    }

    if (!content.trim()) {
      Alert.alert('Empty Transmission', 'Write your encrypted thoughts before transmitting.');
      return;
    }

    if (!isMystery && !recipient.trim()) {
      Alert.alert('Recipient Required', 'Enter a recipient username or switch to Mystery Whisper.');
      return;
    }

    try {
      setLoading(true);
      if (isMystery) {
        await sendMystery({ content: content.trim() });
      } else {
        await sendWhisper({
          recipientUsername: recipient.trim().replace(/^@/, ''),
          content: content.trim(),
        });
      }

      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch {}

      Alert.alert('Transmitted', 'Your encrypted whisper has been deployed into the mesh.', [
        {
          text: 'View Inbox',
          onPress: () => {
            setContent('');
            setRecipient('');
            router.push('/(tabs)/inbox');
          },
        },
      ]);
    } catch (err: any) {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      } catch {}
      Alert.alert('Transmission Interrupted', err.message || 'Could not deliver whisper to destination node.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Header
        title="Deploy Whisper"
        subtitle="End-to-End Ephemeral Encryption"
        meshOnline={true}
        rightAction={
          <Badge
            label={isMystery ? 'ROULETTE' : 'DIRECT'}
            variant={isMystery ? 'magenta' : 'primary'}
            dot={true}
          />
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Mode Selector Segmented Control */}
        <View style={styles.modeWrapper}>
          <SegmentedControl
            options={[
              {
                value: 'target',
                label: 'Target Whisper',
                icon: <User size={15} color={!isMystery ? palette.causticBlue : palette.textTertiary} />,
              },
              {
                value: 'mystery',
                label: 'Mystery Whisper',
                icon: <Sparkles size={15} color={isMystery ? palette.causticMagenta : palette.textTertiary} />,
              },
            ]}
            selectedValue={mode}
            onSelect={(val) => setMode(val as 'target' | 'mystery')}
          />
        </View>

        {/* Target Recipient vs Autonomous Routing Banner */}
        {!isMystery ? (
          <Input
            label="Recipient Operative Handle"
            placeholder="e.g. shadow_rider"
            value={recipient}
            onChangeText={setRecipient}
            autoCapitalize="none"
            autoCorrect={false}
            causticTone="blue"
            leftIcon={<Lock size={16} color={palette.causticBlue} />}
          />
        ) : (
          <Card variant="glowMagenta" style={styles.mysteryBanner}>
            <View style={styles.mysteryIconBox}>
              <EyeOff size={22} color={palette.causticMagenta} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.mysteryTitle}>Autonomous Network Routing</Text>
              <Text style={styles.mysterySubtitle}>
                Zero destination address. This whisper is randomly delivered to an active compatible node in the mesh.
              </Text>
            </View>
          </Card>
        )}

        {/* Liquid Glass Composer Basin */}
        <Card variant="liquid" style={styles.composerBasin}>
          <View style={styles.composerHeader}>
            <Text style={styles.label}>TRANSMISSION PAYLOAD</Text>
            <View style={styles.charCountBadge}>
              <Text
                style={[
                  styles.charCounter,
                  remainingChars < 30 ? styles.charDanger : undefined,
                ]}
              >
                {remainingChars} left
              </Text>
            </View>
          </View>

          <TextInput
            multiline
            numberOfLines={6}
            placeholder="Type your encrypted thoughts here..."
            placeholderTextColor={palette.textTertiary}
            value={content}
            onChangeText={(text) => {
              if (text.length <= charLimit) {
                setContent(text);
              }
            }}
            style={styles.textArea}
            selectionColor={isMystery ? palette.causticMagenta : palette.causticBlue}
          />

          {/* Ephemeral Self-Destruct Timer Capsule */}
          <View style={styles.ttlSection}>
            <Text style={styles.ttlLabel}>EPHEMERAL DESTRUCT TIMER</Text>
            <View style={styles.ttlRow}>
              <TouchableOpacity
                onPress={() => {
                  setTtlOption('burn');
                  Haptics.selectionAsync();
                }}
                activeOpacity={0.8}
                style={[styles.ttlPill, ttlOption === 'burn' && styles.ttlPillActive]}
              >
                <Flame size={12} color={ttlOption === 'burn' ? palette.rose : palette.textTertiary} />
                <Text style={[styles.ttlPillText, ttlOption === 'burn' && styles.ttlPillTextDanger]}>
                  Burn on Read
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setTtlOption('1h');
                  Haptics.selectionAsync();
                }}
                activeOpacity={0.8}
                style={[styles.ttlPill, ttlOption === '1h' && styles.ttlPillActive]}
              >
                <Clock size={12} color={ttlOption === '1h' ? palette.causticBlue : palette.textTertiary} />
                <Text style={[styles.ttlPillText, ttlOption === '1h' && styles.ttlPillTextActive]}>
                  1 Hour
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setTtlOption('24h');
                  Haptics.selectionAsync();
                }}
                activeOpacity={0.8}
                style={[styles.ttlPill, ttlOption === '24h' && styles.ttlPillActive]}
              >
                <Clock size={12} color={ttlOption === '24h' ? palette.causticBlue : palette.textTertiary} />
                <Text style={[styles.ttlPillText, ttlOption === '24h' && styles.ttlPillTextActive]}>
                  24 Hours
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.footerDivider} />

          <View style={styles.footerRow}>
            <View style={styles.shieldRow}>
              <ShieldCheck size={14} color={palette.emerald} />
              <Text style={styles.shieldText}>Hardware Enclave Encrypted</Text>
            </View>
          </View>
        </Card>

        {/* Liquid Transmit Action Button */}
        <Button
          label={loading ? 'Encrypting & Transmitting...' : 'Deploy Whisper to Mesh'}
          onPress={handleSend}
          loading={loading}
          disabled={!content.trim() || (!isMystery && !recipient.trim())}
          variant={isMystery ? 'magenta' : 'primary'}
          icon={<Send size={18} color="#ffffff" />}
          size="lg"
          pill={true}
          style={styles.sendButton}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.bg,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 120, // Avoid floating dock overlap
  },
  modeWrapper: {
    marginBottom: spacing.lg,
  },
  mysteryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  mysteryIconBox: {
    width: 44,
    height: 44,
    borderRadius: radii.full,
    backgroundColor: 'rgba(224, 0, 255, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(224, 0, 255, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mysteryTitle: {
    fontSize: fontSizes.sm + 1,
    fontWeight: '700',
    color: palette.text,
  },
  mysterySubtitle: {
    fontSize: fontSizes.xs,
    color: palette.textSecondary,
    marginTop: 2,
    lineHeight: 18,
  },
  composerBasin: {
    marginBottom: spacing.xl,
    padding: spacing.lg,
  },
  composerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: 10,
    fontWeight: '800',
    color: palette.textSecondary,
    letterSpacing: 0.8,
  },
  charCountBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: palette.border,
  },
  charCounter: {
    fontSize: 10,
    color: palette.textTertiary,
    fontWeight: '600',
  },
  charDanger: {
    color: palette.rose,
    fontWeight: '700',
  },
  textArea: {
    color: palette.text,
    fontSize: fontSizes.md + 1,
    lineHeight: 25,
    minHeight: 130,
    textAlignVertical: 'top',
    paddingVertical: spacing.sm,
  },
  ttlSection: {
    marginTop: spacing.md,
    paddingTop: spacing.sm,
  },
  ttlLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: palette.textTertiary,
    letterSpacing: 0.7,
    marginBottom: spacing.xs + 2,
  },
  ttlRow: {
    flexDirection: 'row',
    gap: spacing.xs + 2,
  },
  ttlPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: palette.border,
  },
  ttlPillActive: {
    backgroundColor: palette.surfaceActive,
    borderColor: palette.borderLight,
  },
  ttlPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: palette.textTertiary,
  },
  ttlPillTextActive: {
    color: palette.causticBlue,
    fontWeight: '700',
  },
  ttlPillTextDanger: {
    color: palette.rose,
    fontWeight: '700',
  },
  footerDivider: {
    height: 1,
    backgroundColor: palette.border,
    marginVertical: spacing.md,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  shieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  shieldText: {
    fontSize: 11,
    color: palette.textSecondary,
    fontWeight: '500',
  },
  sendButton: {
    marginTop: spacing.xs,
  },
});
