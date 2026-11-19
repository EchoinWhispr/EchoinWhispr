import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Share,
  Alert,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useQuery, useMutation } from 'convex/react';
import { api, Id } from '@/lib/convex';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Header } from '@/components/ui/Header';
import { Badge } from '@/components/ui/Badge';
import { ChatBubble } from '@/components/ui/ChatBubble';
import { palette, spacing, radii, fontSizes } from '@/theme/tokens';
import { Send, Share2, Shield, Plus } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

const QUICK_REACTIONS = ['🖤', '🔥', '👀', '⚡', '🤫', '🎭'];

export default function ChamberRoomScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef<any>(null);

  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const [activeMessageId, setActiveMessageId] = useState<string | null>(null);

  const chamberId = id as Id<'echoChambers'>;

  const chamber = useQuery(api.echoChambers.getChamber, { chamberId });
  const messagesResult = useQuery(api.echoChambers.getMessages, {
    chamberId,
    paginationOpts: { numItems: 50, cursor: null },
  });

  const sendMessage = useMutation(api.echoChambers.sendMessage);
  const addReaction = useMutation(api.echoChambers.addReaction);

  const messages = messagesResult?.page || [];

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd?.({ animated: true });
  }, [messages.length]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    try {
      setSending(true);
      await sendMessage({
        chamberId,
        content: inputText.trim(),
      });
      setInputText('');
      try {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {}
    } catch (err: any) {
      Alert.alert('Send Failed', err.message || 'Could not send message.');
    } finally {
      setSending(false);
    }
  };

  const handleShare = async () => {
    if (!chamber) return;
    try {
      await Share.share({
        message: `Join my anonymous Echo Chamber "${chamber.name}" on EchoinWhispr with code: ${chamber.inviteCode}`,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleReaction = async (messageId: Id<'echoChamberMessages'>, emoji: string) => {
    try {
      Haptics.selectionAsync();
      await addReaction({ messageId, emoji });
      setActiveMessageId(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Background Ambient Caustics */}
      <View style={styles.ambientCyanGlow} pointerEvents="none" />
      <View style={styles.ambientMagentaGlow} pointerEvents="none" />

      {/* Floating Island Header */}
      <Header
        title={chamber?.name || 'Echo Chamber'}
        subtitle={`Session Alias: ${chamber?.userAlias || 'Incognito'}`}
        showBack
        rightAction={
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={handleShare} style={styles.glassHeaderBtn}>
              <Share2 size={16} color={palette.textSecondary} />
            </TouchableOpacity>
          </View>
        }
      />

      {/* Security Mesh Banner */}
      <View style={styles.meshBannerContainer}>
        <View style={styles.meshBanner}>
          <View style={styles.specularLine} pointerEvents="none" />
          <View style={styles.meshLeft}>
            <View style={styles.meshShieldOrb}>
              <Shield size={13} color={palette.causticBlue} />
            </View>
            <Text style={styles.meshText}>
              Speaking as{' '}
              <Text style={{ color: chamber?.userColor || palette.causticBlue, fontWeight: '700' }}>
                {chamber?.userAlias || 'Whisper'}
              </Text>
            </Text>
          </View>
          <Badge
            label={`${chamber?.memberCount || 1} online`}
            variant="cyan"
            pulse
            style={styles.meshBadge}
          />
        </View>
      </View>

      {/* Messages Stream */}
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={styles.messageScroll}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd?.({ animated: true })}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg) => {
          const isOwn = (msg as any).isOwnMessage;
          const msgId = msg._id as Id<'echoChamberMessages'>;
          const showReactions = activeMessageId === msg._id;

          // Aggregate reactions
          const rawReactions = (msg.reactions || []) as Array<{ emoji: string }>;
          const reactionCounts: Record<string, number> = {};
          rawReactions.forEach((r) => {
            if (r.emoji) {
              reactionCounts[r.emoji] = (reactionCounts[r.emoji] || 0) + 1;
            }
          });
          const aggregated = Object.entries(reactionCounts).map(([emoji, count]) => ({
            emoji,
            count,
          }));

          const timeFormatted = new Date(msg.createdAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <View
              key={msg._id}
              style={[
                styles.messageRowContainer,
                isOwn ? styles.rowOutgoing : styles.rowIncoming,
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.9}
                onLongPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  setActiveMessageId(showReactions ? null : msg._id);
                }}
              >
                <ChatBubble
                  content={msg.content}
                  isOutgoing={isOwn}
                  senderAlias={(msg as any).anonymousAlias || 'Whisper'}
                  senderColor={(msg as any).aliasColor || palette.causticBlue}
                  timestamp={timeFormatted}
                  reactions={aggregated.length > 0 ? aggregated : undefined}
                />
              </TouchableOpacity>

              {/* Floating Quick Reaction Dock on Long Press / Tap */}
              {showReactions ? (
                <View
                  style={[
                    styles.floatingReactionDock,
                    isOwn ? styles.reactionDockRight : styles.reactionDockLeft,
                  ]}
                >
                  <View style={styles.specularLine} pointerEvents="none" />
                  {QUICK_REACTIONS.map((emoji) => (
                    <TouchableOpacity
                      key={emoji}
                      onPress={() => handleReaction(msgId, emoji)}
                      style={styles.quickEmojiBtn}
                    >
                      <Text style={styles.quickEmoji}>{emoji}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ) : null}
            </View>
          );
        })}
      </ScrollView>

      {/* Floating Liquid Glass Input Bar */}
      <View
        style={[
          styles.inputContainer,
          { paddingBottom: Math.max(insets.bottom, 12) },
        ]}
      >
        <View style={styles.inputGlassDock}>
          <View style={styles.specularLine} pointerEvents="none" />
          
          <TouchableOpacity
            style={styles.attachBtn}
            onPress={() => {
              Haptics.selectionAsync();
            }}
          >
            <Plus size={18} color={palette.textSecondary} />
          </TouchableOpacity>

          <TextInput
            placeholder="Transmit into chamber..."
            placeholderTextColor={palette.textTertiary}
            value={inputText}
            onChangeText={setInputText}
            multiline
            style={styles.inputField}
          />

          <TouchableOpacity
            onPress={handleSend}
            disabled={!inputText.trim() || sending}
            style={[
              styles.sendBtn,
              inputText.trim() ? styles.sendBtnActive : styles.sendBtnDisabled,
            ]}
          >
            <View style={styles.sendSpecularSheen} pointerEvents="none" />
            <Send size={16} color="#ffffff" />
          </TouchableOpacity>
        </View>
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
  ambientCyanGlow: {
    position: 'absolute',
    top: 60,
    right: -40,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(14, 165, 233, 0.08)',
  },
  ambientMagentaGlow: {
    position: 'absolute',
    bottom: 120,
    left: -40,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(224, 0, 255, 0.05)',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  glassHeaderBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.full,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  meshBannerContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  meshBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    backgroundColor: 'rgba(20, 20, 26, 0.72)',
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    position: 'relative',
    overflow: 'hidden',
  },
  specularLine: {
    position: 'absolute',
    top: 0,
    left: 12,
    right: 12,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderRadius: radii.full,
  },
  meshLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  meshShieldOrb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(14, 165, 233, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  meshText: {
    color: palette.textSecondary,
    fontSize: fontSizes.xs,
    fontWeight: '500',
  },
  meshBadge: {
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
  },
  messageScroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: 24,
    gap: spacing.xs,
  },
  messageRowContainer: {
    position: 'relative',
  },
  rowOutgoing: {
    alignItems: 'flex-end',
  },
  rowIncoming: {
    alignItems: 'flex-start',
  },
  floatingReactionDock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(18, 18, 24, 0.94)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    borderRadius: radii.full,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginVertical: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 6,
    position: 'relative',
    overflow: 'hidden',
  },
  reactionDockRight: {
    alignSelf: 'flex-end',
    marginRight: 8,
  },
  reactionDockLeft: {
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  quickEmojiBtn: {
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: radii.full,
  },
  quickEmoji: {
    fontSize: 16,
  },
  inputContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    backgroundColor: 'transparent',
  },
  inputGlassDock: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(22, 22, 28, 0.85)',
    borderRadius: radii.xxl,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    gap: spacing.sm,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },
  attachBtn: {
    width: 32,
    height: 32,
    borderRadius: radii.full,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputField: {
    flex: 1,
    minHeight: 38,
    maxHeight: 96,
    color: palette.text,
    fontSize: fontSizes.sm,
    paddingVertical: spacing.xs,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  sendBtnActive: {
    backgroundColor: palette.causticBlue,
    shadowColor: palette.causticBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 5,
  },
  sendBtnDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    opacity: 0.4,
  },
  sendSpecularSheen: {
    position: 'absolute',
    top: 0,
    left: 4,
    right: 4,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: radii.full,
  },
});
