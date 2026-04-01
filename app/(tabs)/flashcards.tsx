import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  Animated,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { FLASHCARD_DECKS } from '@/constants/nursingData';
import type { FlashcardDeck } from '@/constants/nursingData';

const { width } = Dimensions.get('window');

// ─── Deck Card ────────────────────────────────
function DeckCard({ deck, onPress }: { deck: FlashcardDeck; onPress: () => void }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const masteredPercent = Math.round((deck.masteredCards / Math.max(deck.totalCards, 1)) * 100);

  const pressIn = () => Animated.spring(scaleAnim, { toValue: 0.97, useNativeDriver: true }).start();
  const pressOut = () => Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();

  return (
    <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut}>
      <Animated.View style={[styles.deckCard, { transform: [{ scale: scaleAnim }] }]}>
        <LinearGradient
          colors={[deck.color + '33', Colors.card]}
          style={styles.deckGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Header row */}
          <View style={styles.deckHeader}>
            <View style={[styles.deckIconBg, { backgroundColor: deck.color + '33' }]}>
              <MaterialCommunityIcons name={deck.icon as any} size={24} color={deck.color} />
            </View>
            {deck.dueCards > 0 && (
              <View style={styles.dueBadge}>
                <Text style={styles.dueBadgeText}>{deck.dueCards} due</Text>
              </View>
            )}
          </View>

          {/* Title & description */}
          <Text style={styles.deckTitle}>{deck.title}</Text>
          <Text style={styles.deckDesc} numberOfLines={2}>{deck.description}</Text>

          {/* Progress */}
          <View style={styles.deckProgressRow}>
            <Text style={styles.deckProgressLabel}>
              {deck.masteredCards}/{deck.totalCards} mastered
            </Text>
            <Text style={[styles.deckProgressPct, { color: deck.color }]}>{masteredPercent}%</Text>
          </View>
          <View style={styles.deckProgressBg}>
            <View style={[styles.deckProgressFill, { width: `${masteredPercent}%` as any, backgroundColor: deck.color }]} />
          </View>

          {/* Study button */}
          <Pressable style={[styles.studyBtn, { backgroundColor: deck.color }]} onPress={onPress}>
            <MaterialCommunityIcons name="play" size={16} color="#fff" />
            <Text style={styles.studyBtnText}>Study Now</Text>
          </Pressable>
        </LinearGradient>
      </Animated.View>
    </Pressable>
  );
}

// ─── Stats Bar ────────────────────────────────
function StatsBar() {
  const totalCards = FLASHCARD_DECKS.reduce((s, d) => s + d.totalCards, 0);
  const mastered = FLASHCARD_DECKS.reduce((s, d) => s + d.masteredCards, 0);
  const due = FLASHCARD_DECKS.reduce((s, d) => s + d.dueCards, 0);

  return (
    <View style={styles.statsBar}>
      {[
        { label: 'Total Cards', value: totalCards, color: Colors.primary, icon: 'cards-outline' },
        { label: 'Mastered', value: mastered, color: Colors.success, icon: 'check-decagram' },
        { label: 'Due Today', value: due, color: Colors.warning, icon: 'clock-alert' },
      ].map(s => (
        <View key={s.label} style={styles.statBarItem}>
          <MaterialCommunityIcons name={s.icon as any} size={18} color={s.color} />
          <Text style={[styles.statBarValue, { color: s.color }]}>{s.value}</Text>
          <Text style={styles.statBarLabel}>{s.label}</Text>
        </View>
      ))}
    </View>
  );
}

// ─── Main Screen ──────────────────────────────
export default function FlashcardsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Flashcards</Text>
          <Text style={styles.headerSub}>Spaced repetition study decks</Text>
        </View>
        <Pressable style={styles.headerBtn}>
          <MaterialCommunityIcons name="plus-circle" size={28} color={Colors.primary} />
        </Pressable>
      </View>

      {/* Stats */}
      <StatsBar />

      {/* Tip Card */}
      <View style={styles.tipCard}>
        <MaterialCommunityIcons name="lightbulb-outline" size={18} color={Colors.warning} />
        <Text style={styles.tipText}>
          <Text style={{ color: Colors.warning, fontWeight: Typography.semibold }}>Tip: </Text>
          Swipe right on cards you know, left on cards to review again.
        </Text>
      </View>

      {/* Deck List */}
      <FlatList
        data={FLASHCARD_DECKS}
        keyExtractor={d => d.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: deck }) => (
          <DeckCard
            deck={deck}
            onPress={() => router.push(`/flashcard/${deck.id}`)}
          />
        )}
        ListFooterComponent={<View style={{ height: 20 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: Spacing.base, paddingTop: Spacing.md, paddingBottom: Spacing.sm },
  headerTitle: { fontSize: Typography['2xl'], fontWeight: Typography.extrabold, color: Colors.textPrimary },
  headerSub: { fontSize: Typography.sm, color: Colors.textSecondary, marginTop: 4 },
  headerBtn: { padding: 4 },

  // Stats
  statsBar: { flexDirection: 'row', marginHorizontal: Spacing.base, marginBottom: Spacing.md, backgroundColor: Colors.card, borderRadius: Radius.xl, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  statBarItem: { flex: 1, alignItems: 'center', gap: 4 },
  statBarValue: { fontSize: Typography.xl, fontWeight: Typography.extrabold },
  statBarLabel: { fontSize: 10, color: Colors.textMuted, textAlign: 'center' },

  // Tip
  tipCard: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: Spacing.base, marginBottom: Spacing.md, backgroundColor: Colors.warningBg, borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1, borderColor: Colors.warning + '44' },
  tipText: { flex: 1, fontSize: Typography.sm, color: Colors.textSecondary, lineHeight: 18 },

  // List
  listContent: { paddingHorizontal: Spacing.base },

  // Deck Card
  deckCard: { marginBottom: Spacing.md, borderRadius: Radius.xl, overflow: 'hidden', ...Shadow.md, borderWidth: 1, borderColor: Colors.border },
  deckGradient: { padding: Spacing.base },
  deckHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  deckIconBg: { width: 44, height: 44, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center' },
  dueBadge: { backgroundColor: Colors.warning, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  dueBadgeText: { fontSize: Typography.xs, fontWeight: Typography.bold, color: Colors.textInverse },

  deckTitle: { fontSize: Typography.md, fontWeight: Typography.bold, color: Colors.textPrimary, marginBottom: 4 },
  deckDesc: { fontSize: Typography.sm, color: Colors.textSecondary, lineHeight: 18, marginBottom: Spacing.md },

  deckProgressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  deckProgressLabel: { fontSize: Typography.xs, color: Colors.textMuted },
  deckProgressPct: { fontSize: Typography.xs, fontWeight: Typography.bold },
  deckProgressBg: { height: 6, backgroundColor: Colors.border, borderRadius: Radius.full, overflow: 'hidden', marginBottom: Spacing.md },
  deckProgressFill: { height: '100%', borderRadius: Radius.full },

  studyBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 10, borderRadius: Radius.lg },
  studyBtnText: { fontSize: Typography.sm, fontWeight: Typography.bold, color: '#fff' },
});
