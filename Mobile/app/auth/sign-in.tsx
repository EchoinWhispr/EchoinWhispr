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
import { useSignIn } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { palette, spacing, radii, fontSizes } from '@/theme/tokens';
import { KeyRound, Mail, Lock } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function SignInScreen() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSignInPress = async () => {
    if (!isLoaded) return;
    if (!emailAddress.trim() || !password) {
      Alert.alert('Required Fields', 'Please enter your operative email and password.');
      return;
    }

    try {
      setLoading(true);
      const completeSignIn = await signIn.create({
        identifier: emailAddress.trim(),
        password,
      });

      await setActive({ session: completeSignIn.createdSessionId });
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch {}
      router.replace('/(tabs)');
    } catch (err: any) {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      } catch {}
      Alert.alert('Authentication Failed', err.errors?.[0]?.message || 'Invalid operative credentials.');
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

      <Header title="Authenticate" subtitle="Operative Terminal Access" showBack />

      <View style={styles.content}>
        <Card variant="liquid" style={styles.card}>
          <View style={styles.specularSheen} pointerEvents="none" />

          {/* Holographic Key Emblem */}
          <View style={styles.iconOrbWrapper}>
            <View style={styles.iconOrbGlow} pointerEvents="none" />
            <View style={styles.iconCircle}>
              <KeyRound size={26} color={palette.causticBlue} />
            </View>
          </View>

          <Text style={styles.heading}>Sign In to Mesh</Text>
          <Text style={styles.subheading}>
            Enter your encrypted credentials to unlock your node.
          </Text>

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
            label={loading ? 'Decrypting Key...' : 'Unlock Node'}
            variant="primary"
            size="lg"
            onPress={onSignInPress}
            loading={loading}
            style={{ marginTop: spacing.md }}
          />

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>Need an operative account?</Text>
            <TouchableOpacity onPress={() => router.push('/auth/sign-up')}>
              <Text style={styles.switchLink}>Enlist Node</Text>
            </TouchableOpacity>
          </View>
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
    top: 60,
    right: -40,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(14, 165, 233, 0.10)',
  },
  ambientBottomGlow: {
    position: 'absolute',
    bottom: 80,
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
    backgroundColor: 'rgba(14, 165, 233, 0.25)',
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