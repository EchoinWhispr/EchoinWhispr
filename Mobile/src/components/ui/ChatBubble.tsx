import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { CheckCheck } from 'lucide-react-native';
import { palette, radii, spacing, fontSizes } from '@/theme/tokens';

export interface ChatBubbleProps {
  content: string;
  isOutgoing?: boolean;
  senderAlias?: string;
  senderColor?: string;
  timestamp?: string;
  reactions?: Array<{ emoji: string; count: number }>;
  style?: ViewStyle;
}

export function ChatBubble({
  content,
  isOutgoing = false,
  senderAlias,
  senderColor = palette.cyan,
  timestamp,
  reactions,
  style,
}: ChatBubbleProps) {
  return (
    <View style={[styles.container, isOutgoing ? styles.containerOutgoing : styles.containerIncoming, style]}>
      <View style={[styles.bubble, isOutgoing ? styles.bubbleOutgoing : styles.bubbleIncoming]}>
        {/* Specular internal rim reflection */}
        <View style={styles.specularSheen} pointerEvents="none" />

        {/* Sender persona header for group chats */}
        {!isOutgoing && senderAlias ? (
          <Text style={[styles.senderAlias, { color: senderColor }]}>
            {senderAlias}
          </Text>
        ) : null}

        {/* Message Content */}
        <Text style={styles.messageText}>{content}</Text>

        {/* Metadata footer */}
        <View style={styles.metaRow}>
          {timestamp ? <Text style={styles.timestamp}>{timestamp}</Text> : null}
          {isOutgoing ? (
            <CheckCheck size={13} color="rgba(255, 255, 255, 0.75)" style={styles.checkIcon} />
          ) : null}
        </View>
      </View>

      {/* Floating Reaction Capsules */}
      {reactions && reactions.length > 0 ? (
        <View style={[styles.reactionsContainer, isOutgoing ? styles.reactionsOutgoing : styles.reactionsIncoming]}>
          {reactions.map((r, i) => (
            <View key={i} style={styles.reactionPill}>
              <Text style={styles.reactionEmoji}>{r.emoji}</Text>
              <Text style={styles.reactionCount}>{r.count}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
    maxWidth: '82%',
  },
  containerIncoming: {
    alignSelf: 'flex-start',
  },
  containerOutgoing: {
    alignSelf: 'flex-end',
  },
  bubble: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md + 2,
    borderRadius: radii.xl,
    borderWidth: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  specularSheen: {
    position: 'absolute',
    top: 0,
    left: 14,
    right: 14,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderRadius: radii.full,
  },
  bubbleIncoming: {
    backgroundColor: 'rgba(20, 20, 26, 0.88)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderBottomLeftRadius: radii.xs || 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 3,
  },
  bubbleOutgoing: {
    backgroundColor: 'rgba(14, 165, 233, 0.88)',
    borderColor: 'rgba(255, 255, 255, 0.25)',
    borderBottomRightRadius: radii.xs || 4,
    shadowColor: palette.causticBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 4,
  },
  senderAlias: {
    fontSize: fontSizes.xs,
    fontWeight: '700',
    marginBottom: spacing.xs / 2,
    letterSpacing: 0.2,
  },
  messageText: {
    fontSize: fontSizes.md,
    color: palette.text,
    lineHeight: 21,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: spacing.xs,
    gap: 3,
  },
  timestamp: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.55)',
    fontWeight: '500',
  },
  checkIcon: {
    marginLeft: 2,
  },
  reactionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: -4,
  },
  reactionsIncoming: {
    justifyContent: 'flex-start',
    marginLeft: 6,
  },
  reactionsOutgoing: {
    justifyContent: 'flex-end',
    marginRight: 6,
  },
  reactionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 16, 22, 0.92)',
    borderWidth: 1,
    borderColor: palette.borderLight,
    borderRadius: radii.full,
    paddingHorizontal: 6,
    paddingVertical: 2,
    gap: 3,
  },
  reactionEmoji: {
    fontSize: 12,
  },
  reactionCount: {
    fontSize: 10,
    fontWeight: '600',
    color: palette.textSecondary,
  },
});
