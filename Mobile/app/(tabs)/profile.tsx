import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useAuth, useUser } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { palette, spacing, radii, fontSizes } from '@/theme/tokens';
import {
  User,
  Shield,
  LogOut,
  LogIn,
  Key,
  Cpu,
  Lock,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

const MOODS = [
  { label: 'Reflective', emoji: '🌌' },
  { label: 'Calm', emoji: '🍃' },
  { label: 'Thoughtful', emoji: '💡' },
  { label: 'Curious', emoji: '🔮' },
  { label: 'Vent', emoji: '⚡' },
  { label: 'Restless', emoji: '🔥' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { isSignedIn, signOut } = useAuth();
  const { user } = useUser();
  const [selectedMood, setSelectedMood] = useState('Reflective');

  const handleSignOut = async () => {
    Alert.alert('Disconnect Node', 'Are you sure you want to end this encrypted session?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Disconnect',
        style: 'destructive',
        onPress: async () => {
          try {
            await signOut();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          } catch (err) {
            console.error(err);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Background Ambient Caustic Glows */}
      <View style={styles.ambientTopGlow} pointerEvents="none" />
      <View style={styles.ambientBottomGlow} pointerEvents="none" />

      <Header title="Operative Identity" subtitle="Identity Shield & Mesh Protocols" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* User Identity Liquid Card */}
        <Card variant="liquid" style={styles.profileCard}>
          <View style={styles.avatarRow}>
            {/* Glowing Avatar Orb */}
            <View style={styles.avatarOrbWrapper}>
              <View style={styles.avatarOrbGlow} pointerEvents="none" />
              <View style={styles.avatar}>
                <User size={28} color={palette.causticBlue} />
              </View>
            </View>

            <View style={{ flex: 1 }}>
              <View style={styles.usernameRow}>
                <Text style={styles.username}>
                  {isSignedIn ? `@${user?.username || 'operative'}` : 'Guest Node'}
                </Text>
              </View>
              <Text style={styles.email} numberOfLines={1}>
                {isSignedIn
                  ? user?.primaryEmailAddress?.emailAddress || 'Encrypted'
                  : 'Unauthenticated Terminal'}
              </Text>
              <View style={styles.nodeFingerprint}>
                <Lock size={10} color={palette.causticBlue} />
                <Text style={styles.fingerprintText}>
                  NODE-0x{isSignedIn ? (user?.id ? user.id.slice(-6).toUpperCase() : 'A47B2E') : 'ANON99'}
                </Text>
              </View>
            </View>

            <Badge
              label={isSignedIn ? 'VERIFIED' : 'GUEST'}
              variant={isSignedIn ? 'emerald' : 'default'}
              pulse={isSignedIn}
            />
          </View>
        </Card>

        {/* Mood Resonance Status */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resonance Status</Text>
          <Text style={styles.sectionSubtitle}>
            Broadcast your current headspace to attract complementary whispers
          </Text>

          <View style={styles.moodGrid}>
            {MOODS.map((m) => {
              const active = selectedMood === m.label;
              return (
                <TouchableOpacity
                  key={m.label}
                  activeOpacity={0.8}
                  style={[styles.moodChip, active && styles.moodChipActive]}
                  onPress={() => {
                    setSelectedMood(m.label);
                    Haptics.selectionAsync();
                  }}
                >
                  <View style={styles.moodChipSpecular} pointerEvents="none" />
                  <Text style={styles.moodEmoji}>{m.emoji}</Text>
                  <Text style={[styles.moodText, active && styles.moodTextActive]}>
                    {m.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Network & Security Protocols */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mesh Protocols</Text>
          <Text style={styles.sectionSubtitle}>
            Hardware-backed zero-knowledge routing matrix
          </Text>

          <Card variant="liquid" style={styles.protocolCard}>
            <View style={styles.protocolRow}>
              <View style={styles.protocolLeft}>
                <View style={styles.protocolIconWrapBlue}>
                  <Shield size={16} color={palette.causticBlue} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.protocolTitle}>Zero-Knowledge Routing</Text>
                  <Text style={styles.protocolDesc}>
                    Whisper payloads decoupled from sender IP coordinates
                  </Text>
                </View>
              </View>
              <Badge label="ACTIVE" variant="cyan" pulse />
            </View>

            <View style={styles.divider} />

            <View style={styles.protocolRow}>
              <View style={styles.protocolLeft}>
                <View style={styles.protocolIconWrapGreen}>
                  <Key size={16} color={palette.emerald} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.protocolTitle}>Hardware Enclave Cache</Text>
                  <Text style={styles.protocolDesc}>
                    Keys locked in Apple Keychain / Secure Enclave
                  </Text>
                </View>
              </View>
              <Badge label="SECURE" variant="emerald" />
            </View>

            <View style={styles.divider} />

            <View style={styles.protocolRow}>
              <View style={styles.protocolLeft}>
                <View style={styles.protocolIconWrapMagenta}>
                  <Cpu size={16} color={palette.causticMagenta} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.protocolTitle}>Onion Relay Matrix</Text>
                  <Text style={styles.protocolDesc}>
                    Multi-hop obfuscation with automated 24h key rotation
                  </Text>
                </View>
              </View>
              <Badge label="ROTATING" variant="magenta" pulse />
            </View>
          </Card>
        </View>

        {/* Node Cryptographic Telemetry */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Enclave Diagnostics</Text>
          <View style={styles.statsRow}>
            <Card variant="flat" style={styles.statMiniCard}>
              <Text style={styles.statLabel}>KEY ROTATION</Text>
              <Text style={styles.statValue}>24h Periodic</Text>
            </Card>
            <Card variant="flat" style={styles.statMiniCard}>
              <Text style={styles.statLabel}>LOCAL FOOTPRINT</Text>
              <Text style={styles.statValue}>Zero Cache</Text>
            </Card>
          </View>
        </View>

        {/* Auth CTA / Disconnect */}
        <View style={styles.authSection}>
          {isSignedIn ? (
            <Button
              label="Disconnect Session"
              variant="danger"
              icon={<LogOut size={16} color={palette.rose} />}
              onPress={handleSignOut}
            />
          ) : (
            <Button
              label="Authenticate Operative Node"
              variant="primary"
              icon={<LogIn size={16} color="#ffffff" />}
              onPress={() => router.push('/auth/sign-in')}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.bg,
    position: 'relative',
  },
  ambientTopGlow: {
    position: 'absolute',
    top: 40,
    right: -50,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(14, 165, 233, 0.07)',
  },
  ambientBottomGlow: {
    position: 'absolute',
    bottom: 80,
    left: -50,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(224, 0, 255, 0.05)',
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 110, // Avoid bottom floating dock overlap
  },
  profileCard: {
    marginBottom: spacing.xl,
    padding: spacing.lg,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatarOrbWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarOrbGlow: {
    position: 'absolute',
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: 'rgba(14, 165, 233, 0.25)',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radii.full,
    backgroundColor: 'rgba(18, 24, 38, 0.95)',
    borderWidth: 1.5,
    borderColor: 'rgba(14, 165, 233, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  usernameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  username: {
    color: palette.text,
    fontSize: fontSizes.lg,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  email: {
    color: palette.textTertiary,
    fontSize: fontSizes.xs,
    marginTop: 2,
  },
  nodeFingerprint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  fingerprintText: {
    color: palette.causticBlue,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    color: palette.text,
    fontSize: fontSizes.md,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  sectionSubtitle: {
    color: palette.textTertiary,
    fontSize: fontSizes.xs,
    marginBottom: spacing.md,
    lineHeight: 18,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  moodChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md + 2,
    borderRadius: radii.full,
    backgroundColor: 'rgba(20, 20, 26, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    position: 'relative',
    overflow: 'hidden',
    gap: 6,
  },
  moodChipActive: {
    backgroundColor: 'rgba(14, 165, 233, 0.16)',
    borderColor: palette.causticBlue,
    shadowColor: palette.causticBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 4,
  },
  moodChipSpecular: {
    position: 'absolute',
    top: 0,
    left: 8,
    right: 8,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderRadius: radii.full,
  },
  moodEmoji: {
    fontSize: 13,
  },
  moodText: {
    color: palette.textSecondary,
    fontSize: fontSizes.xs,
    fontWeight: '600',
  },
  moodTextActive: {
    color: palette.causticBlue,
    fontWeight: '700',
  },
  protocolCard: {
    padding: spacing.md + 2,
  },
  protocolRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  protocolLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
    paddingRight: spacing.sm,
  },
  protocolIconWrapBlue: {
    width: 34,
    height: 34,
    borderRadius: radii.md,
    backgroundColor: 'rgba(14, 165, 233, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(14, 165, 233, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  protocolIconWrapGreen: {
    width: 34,
    height: 34,
    borderRadius: radii.md,
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  protocolIconWrapMagenta: {
    width: 34,
    height: 34,
    borderRadius: radii.md,
    backgroundColor: 'rgba(224, 0, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(224, 0, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  protocolTitle: {
    color: palette.text,
    fontSize: fontSizes.sm,
    fontWeight: '600',
  },
  protocolDesc: {
    color: palette.textTertiary,
    fontSize: fontSizes.xs,
    marginTop: 2,
    lineHeight: 16,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginVertical: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statMiniCard: {
    flex: 1,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: palette.textTertiary,
    letterSpacing: 0.8,
  },
  statValue: {
    fontSize: fontSizes.sm,
    fontWeight: '700',
    color: palette.text,
    marginTop: 4,
  },
  authSection: {
    marginTop: spacing.md,
  },
});