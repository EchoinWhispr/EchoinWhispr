import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Modal,
} from 'react-native';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@/lib/convex';
import { useAuth } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { palette, spacing, radii, fontSizes } from '@/theme/tokens';
import {
  MailOpen,
  Lock,
  Clock,
  X,
  ShieldCheck,
  KeyRound,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function InboxScreen() {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [selectedWhisper, setSelectedWhisper] = useState<any | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const receivedWhispers = useQuery(api.whispers.getAllReceivedWhispers);
  const unreadCount = useQuery(api.whispers.getUnreadWhisperCount) || 0;
  const markAsRead = useMutation(api.whispers.markWhisperAsRead);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  const handleOpenWhisper = async (whisper: any) => {
    setSelectedWhisper(whisper);
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {}

    if (!whisper.isRead) {
      try {
        await markAsRead({ whisperId: whisper._id });
      } catch (err) {
        console.error('Failed to mark whisper as read:', err);
      }
    }
  };

  const filteredWhispers = (receivedWhispers || []).filter((w) => {
    if (filter === 'unread') return !w.isRead;
    return true;
  });

  return (
    <View style={styles.container}>
      <Header
        title="Encrypted Inbox"
        subtitle={`${unreadCount} pending decrypt transmissions`}
        meshOnline={true}
        rightAction={
          unreadCount > 0 ? (
            <Badge label={`${unreadCount} NEW`} variant="rose" dot={true} />
          ) : undefined
        }
      />

      {/* Filter Segmented Control */}
      <View style={styles.filterWrapper}>
        <SegmentedControl
          options={[
            { value: 'all', label: `All Transmissions (${receivedWhispers?.length || 0})` },
            { value: 'unread', label: `Unread Only (${unreadCount})` },
          ]}
          selectedValue={filter}
          onSelect={(val) => setFilter(val as 'all' | 'unread')}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={palette.causticMagenta}
          />
        }
      >
        {!isSignedIn ? (
          <Card variant="liquid" style={styles.emptyCard}>
            <View style={styles.emptyLockBadge}>
              <KeyRound size={26} color={palette.causticMagenta} />
            </View>
            <Text style={styles.emptyTitle}>Encrypted Transmission Hub</Text>
            <Text style={styles.emptyText}>
              Connect your cryptographic node credentials to unlock and decrypt received peer transmissions.
            </Text>
            <Button
              label="Authenticate Operative"
              variant="magenta"
              size="md"
              pill={true}
              onPress={() => router.push('/auth/sign-in')}
              style={{ marginTop: spacing.lg }}
            />
          </Card>
        ) : filteredWhispers.length === 0 ? (
          <Card variant="liquid" style={styles.emptyCard}>
            <View style={[styles.emptyLockBadge, { borderColor: palette.border }]}>
              <MailOpen size={26} color={palette.textSecondary} />
            </View>
            <Text style={styles.emptyTitle}>Transmission Stream Clear</Text>
            <Text style={styles.emptyText}>
              {filter === 'unread'
                ? 'All incoming transmissions have been decrypted and verified.'
                : 'Your encrypted inbox is waiting. Deploy a mystery whisper or share your operative handle to receive transmissions.'}
            </Text>
          </Card>
        ) : (
          filteredWhispers.map((whisper) => {
            const isUnread = !whisper.isRead;
            return (
              <TouchableOpacity
                key={whisper._id}
                activeOpacity={0.82}
                onPress={() => handleOpenWhisper(whisper)}
              >
                <Card
                  variant={isUnread ? (whisper.isMystery ? 'glowMagenta' : 'glowBlue') : 'liquid'}
                  style={styles.whisperItem}
                >
                  <View style={styles.itemHeader}>
                    <View style={styles.headerLeft}>
                      <View style={[styles.statusIndicator, isUnread ? styles.statusIndicatorUnread : styles.statusIndicatorRead]}>
                        <Lock size={12} color={isUnread ? '#ffffff' : palette.textTertiary} />
                      </View>
                      <Badge
                        label={whisper.isMystery ? 'Mystery Ghost' : 'Target Whisper'}
                        variant={whisper.isMystery ? 'magenta' : 'primary'}
                        dot={true}
                      />
                      {isUnread ? <Badge label="ENCRYPTED" variant="rose" /> : null}
                    </View>
                    <View style={styles.timeBox}>
                      <Clock size={11} color={palette.textTertiary} />
                      <Text style={styles.timeText}>
                        {new Date(whisper.createdAt).toLocaleDateString([], {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </Text>
                    </View>
                  </View>

                  <Text
                    numberOfLines={2}
                    style={[styles.itemSnippet, isUnread && styles.itemSnippetUnread]}
                  >
                    {isUnread ? '•••••••••••••••••••••••••••••••••••••••••••••••••••••• (Tap to decrypt)' : whisper.content}
                  </Text>
                </Card>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      {/* iOS 27 Liquid Glass Decrypt Modal */}
      <Modal
        visible={!!selectedWhisper}
        animationType="fade"
        transparent
        onRequestClose={() => setSelectedWhisper(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBackdropTap} onTouchEnd={() => setSelectedWhisper(null)} />
          <Card variant="glowMagenta" style={styles.modalContent}>
            <View style={styles.modalHandleBar} />
            <View style={styles.modalHeader}>
              <View style={styles.modalBadgeRow}>
                <Badge
                  label={selectedWhisper?.isMystery ? 'Mystery Ghost' : 'Direct Target'}
                  variant={selectedWhisper?.isMystery ? 'magenta' : 'primary'}
                  dot={true}
                />
                <Badge label="DECRYPTED" variant="emerald" dot={true} />
              </View>
              <TouchableOpacity
                onPress={() => setSelectedWhisper(null)}
                style={styles.modalClose}
                activeOpacity={0.7}
              >
                <X size={16} color={palette.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              <View style={styles.decryptedCard}>
                <Text style={styles.decryptedContent}>
                  {selectedWhisper?.content}
                </Text>
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <View style={styles.metaInfoRow}>
                <ShieldCheck size={13} color={palette.emerald} />
                <Text style={styles.modalTimestamp}>
                  Decrypted payload •{' '}
                  {selectedWhisper
                    ? new Date(selectedWhisper.createdAt).toLocaleString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : ''}
                </Text>
              </View>
              <Button
                label="Dismiss Transmission"
                variant="liquid"
                size="md"
                pill={true}
                onPress={() => setSelectedWhisper(null)}
              />
            </View>
          </Card>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.bg,
  },
  filterWrapper: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 110, // Avoid floating dock overlap
  },
  whisperItem: {
    marginBottom: spacing.sm + 2,
    padding: spacing.md,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  statusIndicator: {
    width: 24,
    height: 24,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 2,
  },
  statusIndicatorUnread: {
    backgroundColor: palette.causticMagenta,
    shadowColor: palette.causticMagenta,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
  },
  statusIndicatorRead: {
    backgroundColor: palette.liquidSurfaceThick,
    borderWidth: 1,
    borderColor: palette.border,
  },
  timeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 11,
    color: palette.textTertiary,
    fontWeight: '500',
  },
  itemSnippet: {
    fontSize: fontSizes.md,
    color: palette.textSecondary,
    lineHeight: 22,
  },
  itemSnippetUnread: {
    color: palette.text,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  emptyCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxl,
    marginTop: spacing.xl,
  },
  emptyLockBadge: {
    width: 60,
    height: 60,
    borderRadius: radii.full,
    backgroundColor: 'rgba(224, 0, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(224, 0, 255, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: palette.text,
    marginBottom: spacing.xs,
  },
  emptyText: {
    color: palette.textSecondary,
    fontSize: fontSizes.sm,
    textAlign: 'center',
    lineHeight: 21,
    maxWidth: 290,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.lg,
  },
  modalBackdropTap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    backgroundColor: 'rgba(18, 18, 24, 0.95)',
    borderTopLeftRadius: radii.xxl,
    borderTopRightRadius: radii.xxl,
    padding: spacing.xl,
    maxHeight: '75%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  modalHandleBar: {
    width: 38,
    height: 4,
    borderRadius: radii.full,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  modalClose: {
    width: 32,
    height: 32,
    borderRadius: radii.full,
    backgroundColor: palette.liquidSurfaceThick,
    borderWidth: 1,
    borderColor: palette.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBody: {
    marginVertical: spacing.sm,
  },
  decryptedCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.07)',
  },
  decryptedContent: {
    color: palette.text,
    fontSize: fontSizes.lg,
    lineHeight: 28,
    fontWeight: '500',
    letterSpacing: -0.2,
  },
  modalFooter: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  metaInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  modalTimestamp: {
    fontSize: 11,
    color: palette.textTertiary,
    fontWeight: '500',
  },
});
