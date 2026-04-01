import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  Dimensions,
  PanResponder,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { FLASHCARDS, FLASHCARD_DECKS } from '@/constants/nursingData';

const { width, height } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.3;

export default function FlashcardStudyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const deck = FLASHCARD_DECKS.find(d => d.id === id) ?? FLASHCARD_DECKS[0];
  const cards = FLASHCARDS.filter(f => f.deckId === id);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState(0);
  const [reviewing, setReviewing] = useState(0);
  const [finished, setFinished] = useState(false);

  // Flip animation
  const flipAnim = useRef(new Animated.Value(0)).current;
  // Swipe animation
  const swipeAnim = useRef(new Animated.Value(0)).current;
  const swipeVertAnim = useRef(new Animated.Value(0)).current;

  const currentCard = cards[currentIndex];
  const progress = currentIndex / Math.max(cards.length, 1);

  const flip = () => {
    const toValue = flipped ? 0 : 1;
    Animated.spring(flipAnim, { toValue, useNativeDriver: true, tension: 60, friction: 8 }).start();
    setFlipped(!flipped);
  };

  const frontInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backInterpolate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });

  const swipeCard = (direction: 'right' | 'left') => {
    const toValue = direction === 'right' ? width * 1.5 : -width * 1.5;

    Animated.parallel([
      Animated.timing(swipeAnim, { toValue, duration: 300, useNativeDriver: true }),
      Animated.timing(swipeVertAnim, { toValue: -30, duration: 300, useNativeDriver: true }),
    ]).start(() => {
      if (direction === 'right') {
        setMastered(m => m + 1);
      } else {
        setReviewing(r => r + 1);
      }

      swipeAnim.setValue(0);
      swipeVertAnim.setValue(0);
      flipAnim.setValue(0);
      setFlipped(false);

      if (currentIndex + 1 >= cards.length) {
        setFinished(true);
      } else {
        setCurrentIndex(i => i + 1);
      }
    });
  };

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gs) => Math.abs(gs.dx) > 10,
    onPanResponderMove: (_, gs) => {
      swipeAnim.setValue(gs.dx);
      swipeVertAnim.setValue(gs.dy * 0.1);
    },
    onPanResponderRelease: (_, gs) => {
      if (gs.dx > SWIPE_THRESHOLD) {
        swipeCard('right');
      } else if (gs.dx < -SWIPE_THRESHOLD) {
        swipeCard('left');
      } else {
        Animated.spring(swipeAnim, { toValue: 0, useNativeDriver: true }).start();
        Animated.spring(swipeVertAnim, { toValue: 0, useNativeDriver: true }).start();
      }
    },
  });

  const cardRotate = swipeAnim.interpolate({
    inputRange: [-width, 0, width],
    outputRange: ['-15deg', '0deg', '15deg'],
  });

  const rightOpacity = swipeAnim.interpolate({ inputRange: [0, width / 3], outputRange: [0, 1], extrapolate: 'clamp' });
  const leftOpacity = swipeAnim.interpolate({ inputRange: [-width / 3, 0], outputRange: [1, 0], extrapolate: 'clamp' });

  // Finished state
  if (finished || cards.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <LinearGradient colors={['#1A2B4A', Colors.background]} style={styles.finishedContainer}>
          <MaterialCommunityIcons name="check-decagram" size={80} color={Colors.success} />
          <Text style={styles.finishedTitle}>Deck Complete! 🎉</Text>
          <Text style={styles.finishedSub}>{deck.title}</Text>

          <View style={styles.finishedStats}>
            <View style={styles.finishedStat}>
              <Text style={[styles.finishedStatNum, { color: Colors.success }]}>{mastered}</Text>
              <Text style={styles.finishedStatLabel}>Got It</Text>
            </View>
            <View style={styles.finishedStat}>
              <Text style={[styles.finishedStatNum, { color: Colors.warning }]}>{reviewing}</Text>
              <Text style={styles.finishedStatLabel}>Still Learning</Text>
            </View>
            <View style={styles.finishedStat}>
              <Text style={[styles.finishedStatNum, { color: Colors.primary }]}>{cards.length}</Text>
              <Text style={styles.finishedStatLabel}>Total Cards</Text>
            </View>
          </View>

          <Pressable style={styles.finishedBtn} onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={18} color="#fff" />
            <Text style={styles.finishedBtnText}>Back to Decks</Text>
          </Pressable>

          <Pressable
            style={[styles.finishedBtn, { backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border }]}
            onPress={() => {
              setCurrentIndex(0);
              setFlipped(false);
              setMastered(0);
              setReviewing(0);
              setFinished(false);
              flipAnim.setValue(0);
              swipeAnim.setValue(0);
            }}
          >
            <MaterialCommunityIcons name="restart" size={18} color={Colors.primary} />
            <Text style={[styles.finishedBtnText, { color: Colors.primary }]}>Study Again</Text>
          </Pressable>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` as any, backgroundColor: deck.color }]} />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.cardCount}>{currentIndex + 1} / {cards.length}</Text>
        <Text style={styles.deckTitle}>{deck.title}</Text>
        <View style={styles.masteredBadge}>
          <MaterialCommunityIcons name="check" size={12} color={Colors.success} />
          <Text style={styles.masteredText}>{mastered}</Text>
        </View>
      </View>

      {/* Swipe Hints */}
      <View style={styles.swipeHints}>
        <Animated.View style={[styles.swipeHintLeft, { opacity: leftOpacity }]}>
          <MaterialCommunityIcons name="refresh" size={16} color={Colors.warning} />
          <Text style={[styles.swipeHintText, { color: Colors.warning }]}>Still Learning</Text>
        </Animated.View>
        <Animated.View style={[styles.swipeHintRight, { opacity: rightOpacity }]}>
          <Text style={[styles.swipeHintText, { color: Colors.success }]}>Got It!</Text>
          <MaterialCommunityIcons name="check" size={16} color={Colors.success} />
        </Animated.View>
      </View>

      {/* Card Stack */}
      <View style={styles.cardArea}>
        {/* Background card (next card peek) */}
        {currentIndex + 1 < cards.length && (
          <View style={[styles.card, styles.cardBack]}>
            <Text style={styles.cardHintText}>Next card...</Text>
          </View>
        )}

        {/* Current Card with flip + swipe */}
        <Animated.View
          style={[
            styles.card,
            styles.cardFront,
            {
              transform: [
                { translateX: swipeAnim },
                { translateY: swipeVertAnim },
                { rotate: cardRotate },
              ],
            },
          ]}
          {...panResponder.panHandlers}
        >
          <Pressable style={{ flex: 1 }} onPress={flip}>
            {/* Front */}
            <Animated.View
              style={[styles.cardFace, { backfaceVisibility: 'hidden', transform: [{ rotateY: frontInterpolate }] }]}
            >
              <LinearGradient colors={[deck.color + '22', Colors.card]} style={styles.cardInner}>
                <View style={[styles.deckBadge, { backgroundColor: deck.color + '33' }]}>
                  <MaterialCommunityIcons name={deck.icon as any} size={16} color={deck.color} />
                  <Text style={[styles.deckBadgeText, { color: deck.color }]}>{deck.title}</Text>
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.cardSideLabel}>TERM</Text>
                  <Text style={styles.cardFrontText}>{currentCard?.front}</Text>
                </View>
                <View style={styles.tapHint}>
                  <MaterialCommunityIcons name="gesture-tap" size={14} color={Colors.textMuted} />
                  <Text style={styles.tapHintText}>Tap to reveal answer</Text>
                </View>
              </LinearGradient>
            </Animated.View>

            {/* Back */}
            <Animated.View
              style={[styles.cardFace, styles.cardFaceAbsolute, { backfaceVisibility: 'hidden', transform: [{ rotateY: backInterpolate }] }]}
            >
              <LinearGradient colors={[Colors.successBg, Colors.card]} style={styles.cardInner}>
                <View style={[styles.deckBadge, { backgroundColor: Colors.successBg }]}>
                  <MaterialCommunityIcons name="lightbulb-on" size={16} color={Colors.success} />
                  <Text style={[styles.deckBadgeText, { color: Colors.success }]}>Answer</Text>
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.cardSideLabel}>DEFINITION</Text>
                  <Text style={styles.cardBackText}>{currentCard?.back}</Text>
                </View>
                <View style={styles.tapHint}>
                  <MaterialCommunityIcons name="gesture-swipe-horizontal" size={14} color={Colors.textMuted} />
                  <Text style={styles.tapHintText}>Swipe to continue</Text>
                </View>
              </LinearGradient>
            </Animated.View>
          </Pressable>
        </Animated.View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionRow}>
        <Pressable style={styles.actionBtnLeft} onPress={() => swipeCard('left')}>
          <MaterialCommunityIcons name="refresh" size={22} color={Colors.warning} />
          <Text style={[styles.actionBtnText, { color: Colors.warning }]}>Still Learning</Text>
        </Pressable>
        <Pressable style={styles.flipBtn} onPress={flip}>
          <MaterialCommunityIcons name="rotate-3d-variant" size={20} color={Colors.primary} />
        </Pressable>
        <Pressable style={styles.actionBtnRight} onPress={() => swipeCard('right')}>
          <MaterialCommunityIcons name="check-bold" size={22} color={Colors.success} />
          <Text style={[styles.actionBtnText, { color: Colors.success }]}>Got It!</Text>
        </Pressable>
      </View>

      {/* Tags */}
      {currentCard?.tags && (
        <View style={styles.tagsRow}>
          {currentCard.tags.map(tag => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const CARD_H = height * 0.42;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  progressBar: { height: 4, backgroundColor: Colors.border },
  progressFill: { height: '100%', borderRadius: 2 },

  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.base, paddingVertical: Spacing.md },
  cardCount: { fontSize: Typography.sm, color: Colors.textMuted, width: 50 },
  deckTitle: { flex: 1, fontSize: Typography.sm, color: Colors.textSecondary, textAlign: 'center', fontWeight: Typography.semibold },
  masteredBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, width: 50, justifyContent: 'flex-end' },
  masteredText: { fontSize: Typography.sm, color: Colors.success, fontWeight: Typography.bold },

  // Swipe hints
  swipeHints: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: Spacing['2xl'], marginBottom: Spacing.sm },
  swipeHintLeft: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  swipeHintRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  swipeHintText: { fontSize: Typography.sm, fontWeight: Typography.bold },

  // Card Area
  cardArea: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.base },
  card: { width: width - Spacing.base * 2, height: CARD_H, borderRadius: Radius.xl, overflow: 'hidden', ...Shadow.lg, borderWidth: 1, borderColor: Colors.border },
  cardBack: { position: 'absolute', top: 8, backgroundColor: Colors.cardElevated, opacity: 0.6, transform: [{ scale: 0.97 }] },
  cardFront: { backgroundColor: Colors.card },
  cardHintText: { textAlign: 'center', color: Colors.textMuted, padding: Spacing.base },

  cardFace: { position: 'absolute', width: '100%', height: '100%' },
  cardFaceAbsolute: {},
  cardInner: { flex: 1, padding: Spacing.lg },
  deckBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full, marginBottom: Spacing.md },
  deckBadgeText: { fontSize: Typography.xs, fontWeight: Typography.semibold },
  cardBody: { flex: 1, justifyContent: 'center' },
  cardSideLabel: { fontSize: 10, fontWeight: Typography.bold, color: Colors.textMuted, letterSpacing: 1.5, marginBottom: Spacing.sm },
  cardFrontText: { fontSize: Typography.xl, fontWeight: Typography.bold, color: Colors.textPrimary, lineHeight: 32 },
  cardBackText: { fontSize: Typography.base, color: Colors.textPrimary, lineHeight: 24 },
  tapHint: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  tapHintText: { fontSize: Typography.xs, color: Colors.textMuted },

  // Action Row
  actionRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.base, paddingVertical: Spacing.md, gap: Spacing.sm },
  actionBtnLeft: { flex: 1, alignItems: 'center', gap: 4, backgroundColor: Colors.warningBg, borderRadius: Radius.lg, paddingVertical: 12, borderWidth: 1, borderColor: Colors.warning + '44' },
  actionBtnRight: { flex: 1, alignItems: 'center', gap: 4, backgroundColor: Colors.successBg, borderRadius: Radius.lg, paddingVertical: 12, borderWidth: 1, borderColor: Colors.success + '44' },
  actionBtnText: { fontSize: Typography.xs, fontWeight: Typography.bold },
  flipBtn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.infoBg, borderRadius: 24, borderWidth: 1, borderColor: Colors.primary + '44' },

  // Tags
  tagsRow: { flexDirection: 'row', gap: 6, paddingHorizontal: Spacing.base, paddingBottom: Spacing.md, flexWrap: 'wrap' },
  tag: { paddingHorizontal: 10, paddingVertical: 4, backgroundColor: Colors.card, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.border },
  tagText: { fontSize: 10, color: Colors.textMuted },

  // Finished
  finishedContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing['2xl'], gap: Spacing.md },
  finishedTitle: { fontSize: Typography['2xl'], fontWeight: Typography.extrabold, color: Colors.textPrimary },
  finishedSub: { fontSize: Typography.base, color: Colors.textSecondary },
  finishedStats: { flexDirection: 'row', gap: Spacing.xl, marginVertical: Spacing.lg },
  finishedStat: { alignItems: 'center', gap: 4 },
  finishedStatNum: { fontSize: Typography['3xl'], fontWeight: Typography.extrabold },
  finishedStatLabel: { fontSize: Typography.sm, color: Colors.textMuted },
  finishedBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.primary, borderRadius: Radius.lg, paddingVertical: 14, paddingHorizontal: Spacing.xl, width: '100%', justifyContent: 'center' },
  finishedBtnText: { fontSize: Typography.base, fontWeight: Typography.bold, color: '#fff' },
});
