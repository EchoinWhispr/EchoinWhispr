import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import * as Haptics from 'expo-haptics';
import { palette, radii, spacing, fontSizes } from '@/theme/tokens';

export interface SegmentedControlOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  style?: ViewStyle;
}

export function SegmentedControl({
  options,
  selectedValue,
  onSelect,
  style,
}: SegmentedControlProps) {
  const handleSelect = (val: string) => {
    if (val === selectedValue) return;
    try {
      Haptics.selectionAsync();
    } catch {
      // ignore
    }
    onSelect(val);
  };

  return (
    <View style={[styles.container, style]}>
      {options.map((option) => {
        const isActive = option.value === selectedValue;
        return (
          <TouchableOpacity
            key={option.value}
            onPress={() => handleSelect(option.value)}
            activeOpacity={0.8}
            style={[styles.segment, isActive && styles.segmentActive]}
          >
            {/* Top highlight for active liquid segment */}
            {isActive ? <View style={styles.specularSheen} pointerEvents="none" /> : null}
            {option.icon ? (
              <View style={[styles.iconWrapper, isActive && styles.iconActive]}>
                {option.icon}
              </View>
            ) : null}
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(16, 16, 22, 0.75)',
    borderRadius: radii.full,
    padding: spacing.xs,
    borderWidth: 1,
    borderColor: palette.border,
  },
  segment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radii.full,
    position: 'relative',
    overflow: 'hidden',
  },
  segmentActive: {
    backgroundColor: palette.surfaceActive,
    borderColor: palette.borderLight,
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 3,
  },
  specularSheen: {
    position: 'absolute',
    top: 0,
    left: 12,
    right: 12,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
    borderRadius: radii.full,
  },
  iconWrapper: {
    marginRight: spacing.xs + 2,
    opacity: 0.65,
  },
  iconActive: {
    opacity: 1,
  },
  label: {
    fontSize: fontSizes.sm,
    fontWeight: '600',
    color: palette.textSecondary,
    letterSpacing: 0.2,
  },
  labelActive: {
    color: palette.text,
    fontWeight: '700',
  },
});
