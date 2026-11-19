import React from 'react';
import { Tabs } from 'expo-router';
import { MessageSquare, Radio, PenSquare, Inbox, User } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { palette, radii } from '@/theme/tokens';
import { StyleSheet, Platform, View } from 'react-native';

export default function TabLayout() {
  const triggerHaptic = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // Haptics fallback
    }
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: palette.causticBlue,
        tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.42)',
        tabBarStyle: styles.floatingDock,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarBackground: () => (
          <View style={styles.dockBackground}>
            <View style={styles.dockSpecularSheen} pointerEvents="none" />
          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        listeners={{ tabPress: triggerHaptic }}
        options={{
          title: 'Feed',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.iconActiveContainer]}>
              <MessageSquare size={focused ? 20 : 19} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="inbox"
        listeners={{ tabPress: triggerHaptic }}
        options={{
          title: 'Inbox',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.iconActiveContainer]}>
              <Inbox size={focused ? 20 : 19} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="compose"
        listeners={{ tabPress: triggerHaptic }}
        options={{
          title: 'Whisper',
          tabBarIcon: () => (
            <View style={styles.centerActionBubble}>
              <View style={styles.centerActionSpecular} pointerEvents="none" />
              <PenSquare size={19} color="#ffffff" />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="chambers"
        listeners={{ tabPress: triggerHaptic }}
        options={{
          title: 'Chambers',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.iconActiveContainer]}>
              <Radio size={focused ? 20 : 19} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        listeners={{ tabPress: triggerHaptic }}
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.iconActiveContainer]}>
              <User size={focused ? 20 : 19} color={color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  floatingDock: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 24 : 16,
    left: 18,
    right: 18,
    height: 64,
    borderRadius: radii.full,
    backgroundColor: 'transparent',
    borderTopWidth: 0,
    elevation: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    paddingBottom: 6,
    paddingTop: 6,
  },
  dockBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(16, 16, 22, 0.9)',
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    overflow: 'hidden',
  },
  dockSpecularSheen: {
    position: 'absolute',
    top: 0,
    left: 24,
    right: 24,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    borderRadius: radii.full,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  iconActiveContainer: {
    transform: [{ scale: 1.08 }],
  },
  centerActionBubble: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: palette.causticBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -8,
    shadowColor: palette.causticBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    overflow: 'hidden',
  },
  centerActionSpecular: {
    position: 'absolute',
    top: 0,
    left: 6,
    right: 6,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: radii.full,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.2,
    marginTop: 2,
  },
});
