import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
  ViewStyle,
  TextStyle,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { palette, radii, spacing, fontSizes } from '@/theme/tokens';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'liquid' | 'magenta';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  label: string;
  onPress: () => void | Promise<void>;
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  pill = false,
  disabled = false,
  loading = false,
  icon,
  style,
  labelStyle,
}: ButtonProps) {
  const handlePress = () => {
    if (disabled || loading) return;
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // Haptics optional fallback
    }
    onPress();
  };

  const getContainerStyle = (): ViewStyle[] => {
    const base: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: pill ? radii.full : radii.lg,
      borderWidth: 1,
      borderColor: 'transparent',
      overflow: 'hidden',
      position: 'relative',
    };

    const sizeStyles: Record<ButtonSize, ViewStyle> = {
      sm: { paddingVertical: spacing.xs + 3, paddingHorizontal: spacing.md },
      md: { paddingVertical: spacing.sm + 4, paddingHorizontal: spacing.lg },
      lg: { paddingVertical: spacing.md + 2, paddingHorizontal: spacing.xl },
    };

    const variantStyles: Record<ButtonVariant, ViewStyle> = {
      primary: {
        backgroundColor: palette.primary,
        borderColor: palette.borderLight,
        shadowColor: palette.causticBlue,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 14,
        elevation: 4,
      },
      magenta: {
        backgroundColor: palette.magenta,
        borderColor: 'rgba(255, 255, 255, 0.25)',
        shadowColor: palette.causticMagenta,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 14,
        elevation: 4,
      },
      liquid: {
        backgroundColor: palette.liquidGlass,
        borderColor: palette.rimHighlight,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 3,
      },
      secondary: {
        backgroundColor: palette.surfaceHighlight,
        borderColor: palette.border,
      },
      ghost: {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      },
      danger: {
        backgroundColor: palette.roseMuted,
        borderColor: palette.rose,
      },
    };

    const disabledStyle: ViewStyle = disabled ? { opacity: 0.45 } : {};

    return [base, sizeStyles[size], variantStyles[variant], disabledStyle, style || {}];
  };

  const getLabelStyle = (): TextStyle[] => {
    const base: TextStyle = {
      fontWeight: '600',
      letterSpacing: 0.2,
    };

    const sizeStyles: Record<ButtonSize, TextStyle> = {
      sm: { fontSize: fontSizes.xs },
      md: { fontSize: fontSizes.sm },
      lg: { fontSize: fontSizes.md },
    };

    const variantStyles: Record<ButtonVariant, TextStyle> = {
      primary: { color: '#ffffff' },
      magenta: { color: '#ffffff' },
      liquid: { color: palette.text },
      secondary: { color: palette.text },
      ghost: { color: palette.textSecondary },
      danger: { color: palette.rose },
    };

    return [base, sizeStyles[size], variantStyles[variant], labelStyle || {}];
  };

  const hasSpecular = variant === 'primary' || variant === 'magenta' || variant === 'liquid';

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      disabled={disabled || loading}
      style={getContainerStyle()}
    >
      {hasSpecular ? (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 12,
            right: 12,
            height: 1,
            backgroundColor: 'rgba(255, 255, 255, 0.35)',
            borderRadius: radii.full,
          }}
          pointerEvents="none"
        />
      ) : null}

      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'ghost' ? palette.text : '#ffffff'}
        />
      ) : (
        <>
          {icon ? <>{icon}</> : null}
          <Text style={[getLabelStyle(), icon ? { marginLeft: spacing.sm } : undefined]}>
            {label}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}
