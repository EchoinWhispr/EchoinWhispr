import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { palette, radii, spacing, fontSizes } from '@/theme/tokens';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  causticTone?: 'blue' | 'magenta';
  containerStyle?: ViewStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  label,
  error,
  causticTone = 'blue',
  containerStyle,
  leftIcon,
  rightIcon,
  style,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const activeFocusStyle = causticTone === 'magenta' ? styles.inputFocusedMagenta : styles.inputFocusedBlue;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View
        style={[
          styles.inputContainer,
          isFocused && activeFocusStyle,
          Boolean(error) && styles.inputError,
        ]}
      >
        {leftIcon ? <View style={styles.iconLeft}>{leftIcon}</View> : null}
        <TextInput
          placeholderTextColor={palette.textTertiary}
          style={[styles.input, style]}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          {...props}
        />
        {rightIcon ? <View style={styles.iconRight}>{rightIcon}</View> : null}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: fontSizes.xs,
    fontWeight: '700',
    color: palette.textSecondary,
    marginBottom: spacing.xs + 2,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 26, 0.7)',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: palette.borderLight,
    paddingHorizontal: spacing.md,
    minHeight: 50,
  },
  inputFocusedBlue: {
    borderColor: palette.causticBlue,
    backgroundColor: 'rgba(24, 24, 32, 0.9)',
    shadowColor: palette.causticBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  inputFocusedMagenta: {
    borderColor: palette.causticMagenta,
    backgroundColor: 'rgba(24, 24, 32, 0.9)',
    shadowColor: palette.causticMagenta,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  inputError: {
    borderColor: palette.rose,
  },
  input: {
    flex: 1,
    color: palette.text,
    fontSize: fontSizes.md,
    paddingVertical: spacing.sm,
  },
  iconLeft: {
    marginRight: spacing.sm,
  },
  iconRight: {
    marginLeft: spacing.sm,
  },
  errorText: {
    fontSize: fontSizes.xs,
    color: palette.rose,
    marginTop: spacing.xs,
    fontWeight: '500',
  },
});
