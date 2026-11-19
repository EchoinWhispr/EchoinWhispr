import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { palette, spacing, fontSizes, radii } from '@/theme/tokens';

export interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  meshOnline?: boolean;
}

export function Header({
  title,
  subtitle,
  showBack = false,
  rightAction,
  meshOnline = false,
}: HeaderProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 14) }]}>
      <View style={styles.content}>
        <View style={styles.left}>
          {showBack ? (
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButton}
              activeOpacity={0.7}
            >
              <ArrowLeft size={18} color={palette.text} />
            </TouchableOpacity>
          ) : null}
          <View>
            <View style={styles.titleRow}>
              <Text style={styles.title}>{title}</Text>
              {meshOnline ? (
                <View style={styles.meshIndicator}>
                  <View style={styles.pulseDot} />
                </View>
              ) : null}
            </View>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>
        </View>
        {rightAction ? <View style={styles.right}>{rightAction}</View> : null}
      </View>
      <View style={styles.bottomBorder} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(3, 3, 5, 0.85)',
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.lg,
    position: 'relative',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  meshIndicator: {
    width: 14,
    height: 14,
    borderRadius: radii.full,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: radii.full,
    backgroundColor: palette.emerald,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: radii.full,
    backgroundColor: palette.liquidSurfaceThick,
    borderWidth: 1,
    borderColor: palette.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    color: palette.text,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: fontSizes.xs,
    color: palette.textSecondary,
    marginTop: 2,
    letterSpacing: 0.1,
  },
  bottomBorder: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: palette.border,
  },
});
