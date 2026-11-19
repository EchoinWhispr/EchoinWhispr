import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Modal,
  Alert,
} from 'react-native';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@/lib/convex';
import { useAuth } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { palette, spacing, radii, fontSizes } from '@/theme/tokens';
import {
  Radio,
  Users,
  Plus,
  ArrowRight,
  KeyRound,
  X,
  Compass,
  Sparkles,
  Lock,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

const TOPICS = ['All', 'Philosophy', 'Tech', 'Vent', 'Life', 'Confessions'];

export default function ChambersScreen() {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [refreshing, setRefreshing] = useState(false);

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinCodeModal, setShowJoinCodeModal] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('General');
  const [description, setDescription] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [loading, setLoading] = useState(false);

  const chambers = useQuery(api.echoChambers.listPublicChambers, {
    topic: selectedTopic === 'All' ? undefined : selectedTopic.toLowerCase(),
    limit: 30,
  });

  const createChamber = useMutation(api.echoChambers.createChamber);
  const joinChamber = useMutation(api.echoChambers.joinChamber);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  const handleCreate = async () => {
    if (!isSignedIn) {
      Alert.alert('Authentication Required', 'Please sign in to deploy an Echo Chamber.');
      return;
    }
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please specify a chamber name.');
      return;
    }

    try {
      setLoading(true);
      const chamberId = await createChamber({
        name: name.trim(),
        topic: topic.trim().toLowerCase(),
        description: description.trim() || undefined,
        isPublic: true,
      });

      setShowCreateModal(false);
      setName('');
      setDescription('');
      router.push(`/chamber/${chamberId}`);
    } catch (err: any) {
      Alert.alert('Deployment Failed', err.message || 'Could not establish chamber.');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinByCode = async () => {
    if (!isSignedIn) {
      Alert.alert('Authentication Required', 'Please sign in to join an Echo Chamber.');
      return;
    }
    if (!inviteCode.trim()) {
      Alert.alert('Validation Error', 'Please enter an invite code.');
      return;
    }

    try {
      setLoading(true);
      const res = await joinChamber({ inviteCode: inviteCode.trim().toUpperCase() });
      setShowJoinCodeModal(false);
      setInviteCode('');
      router.push(`/chamber/${res.chamberId}`);
    } catch (err: any) {
      Alert.alert('Access Denied', err.message || 'Invalid or full invite code.');
    } finally {
      setLoading(false);
    }
  };

  const handleChamberClick = async (chamber: any) => {
    if (!isSignedIn) {
      Alert.alert('Authentication Required', 'Please sign in to enter this Echo Chamber.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Authenticate', onPress: () => router.push('/auth/sign-in') },
      ]);
      return;
    }

    try {
      Haptics.selectionAsync();
    } catch {}

    if (chamber.isMember) {
      router.push(`/chamber/${chamber._id}`);
    } else {
      try {
        await joinChamber({ inviteCode: chamber.inviteCode });
        router.push(`/chamber/${chamber._id}`);
      } catch (err: any) {
        Alert.alert('Access Failed', err.message || 'Could not join chamber.');
      }
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title="Echo Chambers"
        subtitle="Real-Time Group Mesh Topics"
        meshOnline={true}
        rightAction={
          <View style={{ flexDirection: 'row', gap: spacing.xs + 2 }}>
            <TouchableOpacity
              onPress={() => {
                setShowJoinCodeModal(true);
                Haptics.selectionAsync();
              }}
              style={styles.liquidActionButton}
              activeOpacity={0.7}
            >
              <KeyRound size={16} color={palette.causticMagenta} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setShowCreateModal(true);
                Haptics.selectionAsync();
              }}
              style={[styles.liquidActionButton, styles.liquidActionPrimary]}
              activeOpacity={0.7}
            >
              <Plus size={16} color="#ffffff" />
            </TouchableOpacity>
          </View>
        }
      />

      {/* Horizontal Liquid Topic Chips */}
      <View style={styles.topicContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.topicScroll}>
          {TOPICS.map((t) => {
            const active = selectedTopic === t;
            return (
              <TouchableOpacity
                key={t}
                style={[styles.topicChip, active && styles.topicChipActive]}
                activeOpacity={0.8}
                onPress={() => {
                  setSelectedTopic(t);
                  Haptics.selectionAsync();
                }}
              >
                {active ? <View style={styles.chipSpecular} pointerEvents="none" /> : null}
                <Text style={[styles.topicText, active && styles.topicTextActive]}>
                  {t}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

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
        {chambers && chambers.length > 0 ? (
          chambers.map((chamber) => (
            <TouchableOpacity
              key={chamber._id}
              activeOpacity={0.8}
              onPress={() => handleChamberClick(chamber)}
            >
              <Card variant="liquid" style={styles.chamberCard}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleBox}>
                    <View style={styles.chamberBadgeIcon}>
                      <Radio size={16} color={palette.causticBlue} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.cardTitle}>{chamber.name}</Text>
                      <Text style={styles.cardTopic}>#{chamber.topic}</Text>
                    </View>
                  </View>
                  <Badge
                    label={chamber.isMember ? 'ENTER' : 'JOIN'}
                    variant={chamber.isMember ? 'emerald' : 'liquid'}
                    dot={true}
                  />
                </View>

                {chamber.description ? (
                  <Text numberOfLines={2} style={styles.cardDesc}>
                    {chamber.description}
                  </Text>
                ) : null}

                <View style={styles.cardFooter}>
                  <View style={styles.memberBox}>
                    <Users size={13} color={palette.textTertiary} />
                    <Text style={styles.memberText}>
                      {chamber.memberCount || 1} / {chamber.maxMembers} operatives
                    </Text>
                  </View>
                  <View style={styles.enterAction}>
                    <Text style={styles.enterText}>
                      {chamber.isMember ? 'Open Channel' : 'Join Frequency'}
                    </Text>
                    <ArrowRight size={14} color={palette.causticBlue} />
                  </View>
                </View>
              </Card>
            </TouchableOpacity>
          ))
        ) : (
          <Card variant="liquid" style={styles.emptyCard}>
            <View style={styles.emptyIconBox}>
              <Compass size={28} color={palette.causticBlue} />
            </View>
            <Text style={styles.emptyTitle}>Frequency Silent</Text>
            <Text style={styles.emptyText}>
              No operative has established an active echo chamber in this topic frequency yet.
            </Text>
            <Button
              label="Establish Frequency"
              variant="primary"
              size="md"
              pill={true}
              icon={<Sparkles size={16} color="#ffffff" />}
              onPress={() => setShowCreateModal(true)}
              style={{ marginTop: spacing.lg }}
            />
          </Card>
        )}
      </ScrollView>

      {/* iOS 27 Liquid Glass Create Chamber Modal */}
      <Modal
        visible={showCreateModal}
        animationType="fade"
        transparent
        onRequestClose={() => setShowCreateModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBackdropTap} onTouchEnd={() => setShowCreateModal(false)} />
          <Card variant="glowBlue" style={styles.modalContent}>
            <View style={styles.modalHandleBar} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Launch Echo Chamber</Text>
              <TouchableOpacity
                onPress={() => setShowCreateModal(false)}
                style={styles.modalClose}
                activeOpacity={0.7}
              >
                <X size={16} color={palette.text} />
              </TouchableOpacity>
            </View>

            <Input
              label="Chamber Name"
              placeholder="e.g. Midnight Cyberpunk"
              value={name}
              onChangeText={setName}
              causticTone="blue"
            />

            <Input
              label="Topic Channel"
              placeholder="e.g. tech, philosophy, confessions"
              value={topic}
              onChangeText={setTopic}
              causticTone="blue"
            />

            <Input
              label="Frequency Description (Optional)"
              placeholder="State the chamber's code of anonymity..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
              causticTone="blue"
            />

            <Button
              label={loading ? 'Launching Frequency...' : 'Deploy Chamber to Mesh'}
              onPress={handleCreate}
              loading={loading}
              variant="primary"
              size="lg"
              pill={true}
              style={{ marginTop: spacing.md }}
            />
          </Card>
        </View>
      </Modal>

      {/* iOS 27 Liquid Glass Join by Code Modal */}
      <Modal
        visible={showJoinCodeModal}
        animationType="fade"
        transparent
        onRequestClose={() => setShowJoinCodeModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBackdropTap} onTouchEnd={() => setShowJoinCodeModal(false)} />
          <Card variant="glowMagenta" style={styles.modalContent}>
            <View style={styles.modalHandleBar} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Enter Secret Chamber Code</Text>
              <TouchableOpacity
                onPress={() => setShowJoinCodeModal(false)}
                style={styles.modalClose}
                activeOpacity={0.7}
              >
                <X size={16} color={palette.text} />
              </TouchableOpacity>
            </View>

            <Input
              label="Encrypted Invite Code"
              placeholder="e.g. ECH0-987"
              value={inviteCode}
              onChangeText={setInviteCode}
              autoCapitalize="characters"
              autoCorrect={false}
              causticTone="magenta"
              leftIcon={<Lock size={16} color={palette.causticMagenta} />}
            />

            <Button
              label={loading ? 'Verifying Code...' : 'Access Private Chamber'}
              onPress={handleJoinByCode}
              loading={loading}
              variant="magenta"
              size="lg"
              pill={true}
              style={{ marginTop: spacing.md }}
            />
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
  liquidActionButton: {
    width: 36,
    height: 36,
    borderRadius: radii.full,
    backgroundColor: palette.liquidSurfaceThick,
    borderWidth: 1,
    borderColor: palette.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liquidActionPrimary: {
    backgroundColor: palette.causticBlue,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    shadowColor: palette.causticBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  topicContainer: {
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
  },
  topicScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.xs + 2,
  },
  topicChip: {
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: palette.border,
    position: 'relative',
    overflow: 'hidden',
  },
  topicChipActive: {
    backgroundColor: palette.surfaceActive,
    borderColor: palette.borderActive,
    shadowColor: palette.causticBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  chipSpecular: {
    position: 'absolute',
    top: 0,
    left: 8,
    right: 8,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: radii.full,
  },
  topicText: {
    fontSize: fontSizes.xs,
    color: palette.textTertiary,
    fontWeight: '600',
  },
  topicTextActive: {
    color: palette.text,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 110, // Avoid floating dock overlap
  },
  chamberCard: {
    marginBottom: spacing.sm + 2,
    padding: spacing.md + 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs + 2,
  },
  cardTitleBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  chamberBadgeIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.md,
    backgroundColor: 'rgba(14, 165, 233, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(14, 165, 233, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: palette.text,
  },
  cardTopic: {
    fontSize: fontSizes.xs,
    color: palette.textTertiary,
    marginTop: 1,
  },
  cardDesc: {
    fontSize: fontSizes.sm,
    color: palette.textSecondary,
    lineHeight: 20,
    marginVertical: spacing.xs + 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  memberBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  memberText: {
    fontSize: 11,
    color: palette.textTertiary,
    fontWeight: '500',
  },
  enterAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  enterText: {
    fontSize: fontSizes.xs,
    fontWeight: '700',
    color: palette.causticBlue,
  },
  emptyCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxl,
    marginTop: spacing.xl,
  },
  emptyIconBox: {
    width: 60,
    height: 60,
    borderRadius: radii.full,
    backgroundColor: 'rgba(14, 165, 233, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(14, 165, 233, 0.35)',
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
  modalTitle: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: palette.text,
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
});
