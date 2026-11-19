import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { palette, radii, spacing, fontSizes } from '@/theme/tokens';

export type BadgeVariant = 'default' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'primary' | 'magenta' | 'liquid';

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  dot?: boolean;
  pulse?: boolean;
  style?: ViewStyle;
}

export function Badge({ label, variant = 'default', dot = false, pulse = false, style }: BadgeProps) {
  const getBadgeStyle = (): { container: ViewStyle; text: TextStyle; dotColor?: string } => {
    switch (variant) {
      case 'primary':
        return {
          container: { backgroundColor: palette.primaryMuted, borderColor: palette.primary },
          text: { color: palette.primary },
          dotColor: palette.primary,
        };
      case 'magenta':
        return {
          container: { backgroundColor: palette.magentaMuted, borderColor: palette.magenta },
          text: { color: palette.magenta },
          dotColor: palette.magenta,
        };
      case 'cyan':
        return {
          container: { backgroundColor: palette.cyanMuted, borderColor: palette.cyan },
          text: { color: palette.cyan },
          dotColor: palette.cyan,
        };
      case 'emerald':
        return {
          container: { backgroundColor: palette.emeraldMuted, borderColor: palette.emerald },
          text: { color: palette.emerald },
          dotColor: palette.emerald,
        };
      case 'amber':
        return {
          container: { backgroundColor: palette.amberMuted, borderColor: palette.amber },
          text: { color: palette.amber },
          dotColor: palette.amber,
        };
      case 'rose':
        return {
          container: { backgroundColor: palette.roseMuted, borderColor: palette.rose },
          text: { color: palette.rose },
          dotColor: palette.rose,
        };
      case 'liquid':
        return {
          container: { backgroundColor: palette.liquidSurfaceThick, borderColor: palette.borderLight },
          text: { color: palette.text },
          dotColor: palette.primary,
        };
      case 'default':
      default:
        return {
          container: { backgroundColor: palette.surfaceHighlight, borderColor: palette.border },
          text: { color: palette.textSecondary },
        };
    }
  };

  const current = getBadgeStyle();

  return (
    <View style={[styles.badge, current.container, style]}>
      {(dot || pulse) && current.dotColor ? (
        <View style={[styles.dot, { backgroundColor: current.dotColor }, pulse && styles.pulseDot]} />
      ) : null}
      <Text style={[styles.text, current.text]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radii.full,
    marginRight: spacing.xs + 2,
  },
  pulseDot: {
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  text: {
    fontSize: fontSizes.xs,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
