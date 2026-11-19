import React from 'react';
import { View, StyleSheet, ViewProps, StyleProp, ViewStyle } from 'react-native';
import { palette, radii, spacing } from '@/theme/tokens';

export interface CardProps extends ViewProps {
  elevated?: boolean;
  variant?: 'liquid' | 'elevated' | 'glowBlue' | 'glowMagenta' | 'flat';
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

export function Card({ elevated = false, variant, style, children, ...props }: CardProps) {
  const chosenVariant = variant || (elevated ? 'elevated' : 'liquid');

  return (
    <View
      style={[
        styles.card,
        styles[chosenVariant],
        style,
      ]}
      {...props}
    >
      {/* Specular internal rim reflection */}
      <View style={styles.specularSheen} pointerEvents="none" />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.xl,
    padding: spacing.lg,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  specularSheen: {
    position: 'absolute',
    top: 0,
    left: spacing.xl,
    right: spacing.xl,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: radii.full,
  },
  liquid: {
    backgroundColor: palette.liquidGlass,
    borderColor: palette.border,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 4,
  },
  flat: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
  },
  elevated: {
    backgroundColor: palette.surfaceHighlight,
    borderColor: palette.borderLight,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.55,
    shadowRadius: 22,
    elevation: 6,
  },
  glowBlue: {
    backgroundColor: palette.liquidGlass,
    borderColor: palette.borderActive,
    shadowColor: palette.causticBlue,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
  },
  glowMagenta: {
    backgroundColor: palette.liquidGlass,
    borderColor: 'rgba(224, 0, 255, 0.45)',
    shadowColor: palette.causticMagenta,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
  },
});
