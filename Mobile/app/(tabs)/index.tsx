import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useQuery } from 'convex/react';
import { api } from '@/lib/convex';
import { useAuth, useUser } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { palette, spacing, radii, fontSizes } from '@/theme/tokens';
import {
  Sparkles,
  Radio,
  Send,
  Lock,
  Clock,
  Compass,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function FeedScreen() {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const [refreshing, setRefreshing] = React.useState(false);

  // Convex Queries
  const dailyPrompt = useQuery(api.dailyPrompts.getTodaysPrompt);
  const receivedWhispers = useQuery(api.whispers.getAllReceivedWhispers);
  const publicChambers = useQuery(api.echoChambers.listPublicChambers, { limit: 5 });

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  return (
    <View style={styles.container}>
      <Header
        title="EchoinWhispr"
        subtitle="iOS 27 Liquid Glass Mesh"
        meshOnline={true}
        rightAction={
          <Badge
            label={isSignedIn ? `@${user?.username || 'operative'}` : 'Guest Node'}
            variant={isSignedIn ? 'primary' : 'liquid'}
            dot={true}
          />
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={palette.causticBlue}
          />
        }
      >
        {/* Horizontal Active Chambers Orb Carousel */}
        {publicChambers && publicChambers.length > 0 ? (
          <View style={styles.carouselContainer}>
            <View style={styles.carouselHeader}>
              <Text style={styles.carouselSectionTitle}>LIVE MESH ORBS</Text>
              <Text style={styles.carouselCount}>{publicChambers.length} active</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carouselTrack}
            >
              {publicChambers.map((chamber, index) => (
                <TouchableOpacity
                  key={chamber._id}
                  activeOpacity={0.8}
                  style={styles.orbItem}
                  onPress={() => router.push(`/chamber/${chamber._id}`)}
                >
                  <View style={[styles.orbRing, index === 0 ? styles.orbRingActive : styles.orbRingNormal]}>
                    <View style={styles.orbInner}>
                      <Text style={styles.orbInitial}>
                        {chamber.name.charAt(0).toUpperCase()}
                      </Text>
                    </View>
                    <View style={styles.orbLiveDot} />
                  </View>
                  <Text style={styles.orbLabel} numberOfLines={1}>
                    {chamber.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        ) : null}

        {/* Liquid Glass Hero: Whisper of the Day */}
        <Card variant="glowBlue" style={styles.heroPromptCard}>
          <View style={styles.promptHeader}>
            <View style={styles.promptBadgeRow}>
              <Sparkles size={14} color={palette.causticBlue} />
              <Text style={styles.promptBadgeText}>WHISPER OF THE DAY</Text>
            </View>
            <Badge label={dailyPrompt?.category || 'Reflection'} variant="cyan" dot={true} />
          </View>

          <Text style={styles.promptText}>
            {dailyPrompt?.content ||
              '“What is a secret burden you are carrying today that you wish you could share anonymously?”'}
          </Text>

          <View style={styles.promptFooter}>
            <Button
              label="Respond Anonymously"
              variant="liquid"
              size="sm"
              pill={true}
              icon={<Zap size={13} color={palette.causticBlue} />}
              onPress={() => router.push('/(tabs)/compose')}
            />
          </View>
        </Card>

        {/* Quick Action Liquid Dock */}
        <View style={styles.quickDock}>
          <TouchableOpacity
            style={styles.dockItem}
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)/compose')}
          >
            <View style={styles.dockItemSheen} pointerEvents="none" />
            <View style={[styles.dockIcon, { backgroundColor: palette.primaryMuted }]}>
              <Send size={18} color={palette.causticBlue} />
            </View>
            <Text style={styles.dockText}>New Whisper</Text>
            <Text style={styles.dockSubtext}>Encrypted</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dockItem}
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)/chambers')}
          >
            <View style={styles.dockItemSheen} pointerEvents="none" />
            <View style={[styles.dockIcon, { backgroundColor: palette.emeraldMuted }]}>
              <Radio size={18} color={palette.emerald} />
            </View>
            <Text style={styles.dockText}>Chambers</Text>
            <Text style={styles.dockSubtext}>Real-Time</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dockItem}
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)/inbox')}
          >
            <View style={styles.dockItemSheen} pointerEvents="none" />
            <View style={[styles.dockIcon, { backgroundColor: palette.magentaMuted }]}>
              <Lock size={18} color={palette.causticMagenta} />
            </View>
            <Text style={styles.dockText}>Decrypt Inbox</Text>
            <Text style={styles.dockSubtext}>Zero-Knowledge</Text>
          </TouchableOpacity>
        </View>

        {/* Active Chambers Stream */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderTitleRow}>
              <Radio size={15} color={palette.causticBlue} />
              <Text style={styles.sectionTitle}>Active Echo Chambers</Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/chambers')}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={styles.seeAllText}>Explore All →</Text>
            </TouchableOpacity>
          </View>

          {publicChambers && publicChambers.length > 0 ? (
            publicChambers.slice(0, 3).map((chamber) => (
              <TouchableOpacity
                key={chamber._id}
                activeOpacity={0.8}
                onPress={() => router.push(`/chamber/${chamber._id}`)}
              >
                <Card variant="liquid" style={styles.chamberRow}>
                  <View style={styles.chamberLeft}>
                    <View style={styles.chamberAvatar}>
                      <Text style={styles.chamberAvatarText}>
                        {chamber.name.charAt(0).toUpperCase()}
                      </Text>
                    </View>
                    <View style={styles.chamberInfo}>
                      <Text style={styles.chamberName}>{chamber.name}</Text>
                      <Text style={styles.chamberTopic}>#{chamber.topic}</Text>
                    </View>
                  </View>
                  <View style={styles.chamberMeta}>
                    <Badge
                      label={`${chamber.memberCount || 1}/${chamber.maxMembers}`}
                      variant={chamber.memberCount && chamber.memberCount > 40 ? 'amber' : 'default'}
                    />
                    <ArrowRight size={15} color={palette.textTertiary} />
                  </View>
                </Card>
              </TouchableOpacity>
            ))
          ) : (
            <Card variant="liquid" style={styles.emptyCard}>
              <Compass size={24} color={palette.textTertiary} />
              <Text style={styles.emptyText}>No active chambers in local mesh</Text>
            </Card>
          )}
        </View>

        {/* Incoming Whispers Transmission Feed */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderTitleRow}>
              <ShieldCheck size={15} color={palette.causticMagenta} />
              <Text style={styles.sectionTitle}>Incoming Encrypted Whispers</Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/inbox')}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={styles.seeAllText}>View Inbox →</Text>
            </TouchableOpacity>
          </View>

          {receivedWhispers && receivedWhispers.length > 0 ? (
            receivedWhispers.slice(0, 5).map((whisper) => (
              <Card
                key={whisper._id}
                variant={whisper.isMystery ? 'glowMagenta' : 'liquid'}
                style={styles.whisperCard}
              >
                <View style={styles.whisperMeta}>
                  <View style={styles.whisperTagRow}>
                    <Badge
                      label={whisper.isMystery ? 'Mystery Ghost' : 'Target Whisper'}
                      variant={whisper.isMystery ? 'magenta' : 'primary'}
                      dot={true}
                    />
                    {!whisper.isRead ? <Badge label="UNREAD" variant="rose" /> : null}
                  </View>
                  <View style={styles.timeRow}>
                    <Clock size={12} color={palette.textTertiary} />
                    <Text style={styles.timeText}>
                      {new Date(whisper.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </Text>
                  </View>
                </View>
                <Text style={styles.whisperContent}>{whisper.content}</Text>
              </Card>
            ))
          ) : (
            <Card variant="liquid" style={styles.emptyCard}>
              <View style={styles.emptyLockBadge}>
                <Lock size={22} color={palette.causticMagenta} />
              </View>
              <Text style={styles.emptyTitle}>Encrypted Transmission Void</Text>
              <Text style={styles.emptyText}>
                {isSignedIn
                  ? 'Your encrypted inbox is quiet. No new transmissions.'
                  : 'Sign in to decrypt incoming transmissions on your node.'}
              </Text>
              {!isSignedIn ? (
                <Button
                  label="Authenticate Node"
                  variant="primary"
                  size="md"
                  pill={true}
                  style={{ marginTop: spacing.lg }}
                  onPress={() => router.push('/auth/sign-in')}
                />
              ) : null}
            </Card>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.bg,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 110, // Avoid floating dock overlap
  },
  carouselContainer: {
    marginBottom: spacing.lg,
  },
  carouselHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs + 2,
    paddingHorizontal: 2,
  },
  carouselSectionTitle: {
    fontSize: 10,
    fontWeight: '800',
    color: palette.textTertiary,
    letterSpacing: 1.1,
  },
  carouselCount: {
    fontSize: 11,
    color: palette.emerald,
    fontWeight: '600',
  },
  carouselTrack: {
    paddingVertical: spacing.xs,
    gap: spacing.md,
  },
  orbItem: {
    alignItems: 'center',
    width: 62,
  },
  orbRing: {
    width: 52,
    height: 52,
    borderRadius: radii.full,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1.5,
  },
  orbRingActive: {
    borderColor: palette.causticBlue,
    shadowColor: palette.causticBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  orbRingNormal: {
    borderColor: palette.borderLight,
  },
  orbInner: {
    width: '100%',
    height: '100%',
    borderRadius: radii.full,
    backgroundColor: 'rgba(20, 20, 26, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbInitial: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: palette.text,
  },
  orbLiveDot: {
    position: 'absolute',
    bottom: 0,
    right: 2,
    width: 10,
    height: 10,
    borderRadius: radii.full,
    backgroundColor: palette.emerald,
    borderWidth: 2,
    borderColor: palette.bg,
  },
  orbLabel: {
    fontSize: 11,
    color: palette.textSecondary,
    marginTop: 4,
    textAlign: 'center',
    fontWeight: '500',
  },
  heroPromptCard: {
    marginBottom: spacing.lg,
  },
  promptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  promptBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  promptBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: palette.causticBlue,
    letterSpacing: 0.8,
  },
  promptText: {
    color: palette.text,
    fontSize: fontSizes.md + 1,
    lineHeight: 24,
    fontWeight: '500',
    marginVertical: spacing.sm,
  },
  promptFooter: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  quickDock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  dockItem: {
    flex: 1,
    backgroundColor: 'rgba(18, 18, 24, 0.75)',
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radii.xl,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  dockItemSheen: {
    position: 'absolute',
    top: 0,
    left: 10,
    right: 10,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: radii.full,
  },
  dockIcon: {
    width: 42,
    height: 42,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  dockText: {
    color: palette.text,
    fontSize: fontSizes.xs + 1,
    fontWeight: '700',
    textAlign: 'center',
  },
  dockSubtext: {
    color: palette.textTertiary,
    fontSize: 9,
    fontWeight: '600',
    marginTop: 1,
    letterSpacing: 0.3,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm + 2,
    paddingHorizontal: 2,
  },
  sectionHeaderTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  sectionTitle: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: palette.text,
    letterSpacing: -0.2,
  },
  seeAllText: {
    fontSize: fontSizes.xs + 1,
    fontWeight: '600',
    color: palette.causticBlue,
  },
  chamberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
    paddingVertical: spacing.md,
  },
  chamberLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  chamberAvatar: {
    width: 38,
    height: 38,
    borderRadius: radii.md,
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(14, 165, 233, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chamberAvatarText: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: palette.causticBlue,
  },
  chamberInfo: {
    flex: 1,
  },
  chamberName: {
    fontSize: fontSizes.md,
    fontWeight: '600',
    color: palette.text,
  },
  chamberTopic: {
    fontSize: fontSizes.xs,
    color: palette.textTertiary,
    marginTop: 2,
  },
  chamberMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  whisperCard: {
    marginBottom: spacing.sm + 2,
  },
  whisperMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  whisperTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 11,
    color: palette.textTertiary,
    fontWeight: '500',
  },
  whisperContent: {
    fontSize: fontSizes.md,
    color: palette.text,
    lineHeight: 22,
  },
  emptyCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyLockBadge: {
    width: 52,
    height: 52,
    borderRadius: radii.full,
    backgroundColor: 'rgba(224, 0, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(224, 0, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: palette.text,
    marginBottom: spacing.xs,
  },
  emptyText: {
    color: palette.textSecondary,
    fontSize: fontSizes.sm,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 280,
  },
});
