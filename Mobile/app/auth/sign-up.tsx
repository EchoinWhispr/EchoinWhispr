import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useSignUp } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { palette, spacing, radii, fontSizes } from '@/theme/tokens';
import { UserPlus, Mail, Lock, User, KeyRound, CheckCircle2 } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function SignUpScreen() {
  const { signUp, setActive, isLoaded } = useSignUp();
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const onSignUpPress = async () => {
    if (!isLoaded) return;
    if (!username.trim() || !emailAddress.trim() || !password) {
      Alert.alert('Required Fields', 'Please complete all operative registration fields.');
      return;
    }

    try {
      setLoading(true);
      await signUp.create({
        username: username.trim(),
        emailAddress: emailAddress.trim(),
        password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      setPendingVerification(true);
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch {}
    } catch (err: any) {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      } catch {}
      Alert.alert('Registration Failed', err.errors?.[0]?.message || 'Could not register node.');
    } finally {
      setLoading(false);
    }
  };

  const onPressVerify = async () => {
    if (!isLoaded) return;

    try {
      setLoading(true);
      const completeSignUp = await signUp.attemptEmailAddressVerification({ code });

      await setActive({ session: completeSignUp.createdSessionId });
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch {}
      router.replace('/(tabs)');
    } catch (err: any) {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      } catch {}
      Alert.alert('Verification Failed', err.errors?.[0]?.message || 'Invalid verification code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Background Ambient Caustics */}
      <View style={styles.ambientTopGlow} pointerEvents="none" />
      <View style={styles.ambientBottomGlow} pointerEvents="none" />

      <Header title="Enlist Operative" subtitle="Register Mesh Identity" showBack />

      <View style={styles.content}>
        <Card variant="liquid" style={styles.card}>
          <View style={styles.specularSheen} pointerEvents="none" />

          {/* Holographic UserPlus / Check Emblem */}
          <View style={styles.iconOrbWrapper}>
            <View
              style={[
                styles.iconOrbGlow,
                pendingVerification ? styles.glowEmerald : styles.glowCyan,
              ]}
              pointerEvents="none"
            />
            <View style={styles.iconCircle}>
              {pendingVerification ? (
                <CheckCircle2 size={26} color={palette.emerald} />
              ) : (
                <UserPlus size={26} color={palette.causticBlue} />
              )}
            </View>
          </View>

          <Text style={styles.heading}>
            {pendingVerification ? 'Verify Identity Token' : 'Join EchoinWhispr'}
          </Text>
          <Text style={styles.subheading}>
            {pendingVerification
              ? 'Enter the 6-digit authentication token sent to your email.'
              : 'Create your pseudonymous handle on the encrypted mesh.'}
          </Text>

          {!pendingVerification ? (
            <>
              <Input
                label="Pseudonym / Handle"
                placeholder="shadow_operative"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                leftIcon={<User size={16} color={palette.textTertiary} />}
              />

              <Input
                label="Operative Email"
                placeholder="operative@echoinwhispr.app"
                value={emailAddress}
                onChangeText={setEmailAddress}
                autoCapitalize="none"
                keyboardType="email-address"
                leftIcon={<Mail size={16} color={palette.textTertiary} />}
              />

              <Input
                label="Secret Key / Password"
                placeholder="••••••••••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                leftIcon={<Lock size={16} color={palette.textTertiary} />}
              />

              <Button
                label={loading ? 'Registering Node...' : 'Create Operative Node'}
                variant="primary"
                size="lg"
                onPress={onSignUpPress}
                loading={loading}
                style={{ marginTop: spacing.md }}
              />

              <View style={styles.switchRow}>
                <Text style={styles.switchText}>Already have an operative node?</Text>
                <TouchableOpacity onPress={() => router.push('/auth/sign-in')}>
                  <Text style={styles.switchLink}>Sign In</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <Input
                label="Authentication Code"
                placeholder="123456"
                value={code}
                onChangeText={setCode}
                keyboardType="number-pad"
                leftIcon={<KeyRound size={16} color={palette.textTertiary} />}
              />

              <Button
                label={loading ? 'Verifying Token...' : 'Complete Enlistment'}
                variant="primary"
                size="lg"
                onPress={onPressVerify}
                loading={loading}
                style={{ marginTop: spacing.md }}
              />
            </>
          )}
        </Card>
      </View>
    </KeyboardAvoidingView>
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
    top: 50,
    right: -40,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(14, 165, 233, 0.10)',
  },
  ambientBottomGlow: {
    position: 'absolute',
    bottom: 70,
    left: -40,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(224, 0, 255, 0.08)',
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  card: {
    padding: spacing.xl,
    position: 'relative',
    overflow: 'hidden',
  },
  specularSheen: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: radii.full,
  },
  iconOrbWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  iconOrbGlow: {
    position: 'absolute',
    width: 68,
    height: 68,
    borderRadius: 34,
  },
  glowCyan: {
    backgroundColor: 'rgba(14, 165, 233, 0.25)',
  },
  glowEmerald: {
    backgroundColor: 'rgba(16, 185, 129, 0.25)',
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: radii.full,
    backgroundColor: 'rgba(18, 24, 38, 0.95)',
    borderWidth: 1.5,
    borderColor: 'rgba(14, 165, 233, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    color: palette.text,
    fontSize: fontSizes.xl,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: -0.4,
  },
  subheading: {
    color: palette.textTertiary,
    fontSize: fontSizes.xs,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: spacing.xl,
    lineHeight: 18,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xl,
  },
  switchText: {
    color: palette.textTertiary,
    fontSize: fontSizes.xs,
  },
  switchLink: {
    color: palette.causticBlue,
    fontSize: fontSizes.xs,
    fontWeight: '700',
  },
});