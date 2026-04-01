import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { CATEGORIES, QUESTIONS, USER_PROFILE } from '@/constants/nursingData';

const { width } = Dimensions.get('window');

// ─── Animated Progress Ring ───────────────────
function ProgressRing({ percent }: { percent: number }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const animValue = useRef(new Animated.Value(0)).current;
  const SIZE = 140;
  const STROKE = 12;
  const RADIUS = (SIZE - STROKE) / 2;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: percent / 100,
      duration: 1400,
      useNativeDriver: false,
    }).start();
  }, [percent]);

  const strokeDashoffset = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [CIRCUMFERENCE, CIRCUMFERENCE * (1 - percent / 100)],
  });

  return (
    <View style={{ width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          position: 'absolute',
          width: SIZE,
          height: SIZE,
          borderRadius: SIZE / 2,
          borderWidth: STROKE,
          borderColor: theme.border,
        }}
      />
      <View style={{ alignItems: 'center' }}>
        <Text style={styles.ringPercent}>{percent}%</Text>
        <Text style={styles.ringLabel}>Ready</Text>
      </View>
      <Animated.View
        style={{
          position: 'absolute',
          width: SIZE,
          height: SIZE,
          borderRadius: SIZE / 2,
          borderWidth: STROKE,
          borderColor: theme.primary,
          borderTopColor: theme.primary,
          borderRightColor: percent > 25 ? theme.primary : 'transparent',
          borderBottomColor: percent > 50 ? theme.primary : 'transparent',
          borderLeftColor: percent > 75 ? theme.primary : 'transparent',
          transform: [{ rotate: '-90deg' }],
          opacity: 0.9,
        }}
      />
    </View>
  );
}

// ─── Category Card ────────────────────────────
function CategoryCard({ category, onPress }: { category: typeof CATEGORIES[0]; onPress: () => void }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const accuracyPercent = Math.round((category.correct / Math.max(category.completed, 1)) * 100);
  const completionPercent = Math.round((category.completed / category.totalQuestions) * 100);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => Animated.spring(scaleAnim, { toValue: 0.97, useNativeDriver: true }).start();
  const onPressOut = () => Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();

  return (
    <Pressable onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
      <Animated.View style={[styles.categoryCard, { transform: [{ scale: scaleAnim }] }]}>
        <View style={[styles.categoryIconBg, { backgroundColor: category.color + '22' }]}>
          <MaterialCommunityIcons name={category.icon as any} size={20} color={category.color} />
        </View>
        <Text style={styles.categoryName} numberOfLines={1}>{category.shortName}</Text>
        <Text style={styles.categoryAccuracy}>{accuracyPercent}%</Text>
        <View style={styles.categoryProgressBg}>
          <View style={[styles.categoryProgressFill, { width: `${completionPercent}%` as any, backgroundColor: category.color }]} />
        </View>
        <Text style={styles.categoryCount}>{category.completed}/{category.totalQuestions} Qs</Text>
      </Animated.View>
    </Pressable>
  );
}

// ─── Recent Activity Item ─────────────────────
function RecentActivityItem({ question }: { question: typeof QUESTIONS[0] }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const isCorrect = question.status === 'correct';
  const category = CATEGORIES.find(c => c.id === question.categoryId);

  return (
    <View style={styles.recentItem}>
      <View style={[styles.recentDot, { backgroundColor: isCorrect ? theme.success : theme.danger }]} />
      <View style={{ flex: 1 }}>
        <Text style={styles.recentStem} numberOfLines={2}>{question.stem}</Text>
        <Text style={styles.recentMeta}>{category?.shortName} · {question.difficulty}</Text>
      </View>
      <MaterialCommunityIcons
        name={isCorrect ? 'check-circle' : 'close-circle'}
        size={22}
        color={isCorrect ? theme.success : theme.danger}
      />
    </View>
  );
}

// ─── Main Dashboard ───────────────────────────
export default function DashboardScreen() {
  const router = useRouter();
  const profile = USER_PROFILE;
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const recentQuestions = QUESTIONS.filter(q => q.status !== 'unanswered').slice(0, 3);

  const totalCompleted = CATEGORIES.reduce((sum, c) => sum + c.completed, 0);
  const totalQuestions = CATEGORIES.reduce((sum, c) => sum + c.totalQuestions, 0);
  const overallAccurate = CATEGORIES.reduce((sum, c) => sum + c.correct, 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* ── Header ── */}
        <LinearGradient colors={theme.gradientPrimary} style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Good Morning 👋</Text>
              <Text style={styles.userName}>{profile.name}</Text>
            </View>
            <View style={styles.streakBadge}>
              <Text style={styles.streakFire}>🔥</Text>
              <Text style={styles.streakNum}>{profile.streak}</Text>
              <Text style={styles.streakText}>day streak</Text>
            </View>
          </View>

          {/* Exam Countdown */}
          <View style={styles.examCard}>
            <MaterialCommunityIcons name="calendar-clock" size={20} color={theme.warning} />
            <Text style={styles.examText}>
              NCLEX in <Text style={styles.examHighlight}>{profile.daysUntilExam} days</Text> · {profile.examDate}
            </Text>
          </View>
        </LinearGradient>

        {/* ── Readiness Card ── */}
        <View style={styles.readinessCard}>
          <View style={styles.readinessLeft}>
            <Text style={styles.sectionTitle}>NCLEX Readiness</Text>
            <Text style={styles.readinessSubtitle}>Based on your performance across all categories</Text>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{overallAccurate}</Text>
                <Text style={styles.statLabel}>Correct</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{totalCompleted}</Text>
                <Text style={styles.statLabel}>Answered</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{Math.round((overallAccurate / Math.max(totalCompleted, 1)) * 100)}%</Text>
                <Text style={styles.statLabel}>Accuracy</Text>
              </View>
            </View>
          </View>

          <ProgressRing percent={profile.readinessPercent} />
        </View>

        {/* ── Daily Goal ── */}
        <View style={styles.goalCard}>
          <View style={styles.goalHeader}>
            <View>
              <Text style={styles.sectionTitle}>Today's Goal</Text>
              <Text style={styles.goalSub}>{profile.questionsToday} of {profile.dailyGoal} questions</Text>
            </View>
            <Text style={styles.goalPercent}>
              {Math.round((profile.questionsToday / profile.dailyGoal) * 100)}%
            </Text>
          </View>
          <View style={styles.goalBarBg}>
            <Animated.View
              style={[
                styles.goalBarFill,
                { width: `${Math.round((profile.questionsToday / profile.dailyGoal) * 100)}%` as any },
              ]}
            />
          </View>
          <Text style={styles.goalMotivation}>
            {profile.questionsToday >= profile.dailyGoal
              ? '🎉 Goal complete! Keep going!'
              : `${profile.dailyGoal - profile.questionsToday} more to hit your goal today`}
          </Text>
        </View>

        {/* ── Quick Actions ── */}
        <View style={styles.actionRow}>
          <Pressable style={[styles.actionBtn, styles.actionBtnPrimary]} onPress={() => router.push('/questions')}>
            <MaterialCommunityIcons name="play-circle" size={20} color={theme.textInverse} />
            <Text style={styles.actionBtnText}>Start Quiz</Text>
          </Pressable>
          <Pressable style={[styles.actionBtn, styles.actionBtnSecondary]} onPress={() => router.push('/questions')}>
            <MaterialCommunityIcons name="refresh-circle" size={20} color={theme.danger} />
            <Text style={[styles.actionBtnText, { color: theme.danger }]}>Review Incorrect</Text>
          </Pressable>
        </View>

        {/* ── Create Test Widget ── */}
        <View style={styles.testWidget}>
          <View style={styles.testWidgetHeader}>
            <MaterialCommunityIcons name="clipboard-check" size={22} color={theme.primary} />
            <Text style={styles.testWidgetTitle}>Create Practice Test</Text>
          </View>
          <Text style={styles.testWidgetDesc}>Customize a study session tailored to your needs.</Text>
          <Pressable style={styles.testStartBtn} onPress={() => router.push('/test')}>
            <Text style={styles.testStartBtnText}>Configure & Start Test</Text>
            <MaterialCommunityIcons name="arrow-right" size={18} color={theme.textInverse} />
          </Pressable>
        </View>

        {/* ── Categories ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <Pressable onPress={() => router.push('/questions')}>
              <Text style={styles.seeAll}>See All</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
            {CATEGORIES.map(cat => (
              <CategoryCard
                key={cat.id}
                category={cat}
                onPress={() => router.push('/questions')}
              />
            ))}
          </ScrollView>
        </View>

        {/* ── Recent Activity ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <Pressable onPress={() => router.push('/performance')}>
              <Text style={styles.seeAll}>View All</Text>
            </Pressable>
          </View>
          <View style={styles.recentCard}>
            {recentQuestions.length > 0 ? (
              recentQuestions.map((q, idx) => (
                <View key={q.id}>
                  <RecentActivityItem question={q} />
                  {idx < recentQuestions.length - 1 && <View style={styles.recentDivider} />}
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>No recent activity. Start practicing!</Text>
            )}
          </View>
        </View>

        {/* ── Study Stats ── */}
        <View style={styles.statsGrid}>
          {[
            { icon: 'trophy', label: 'Best Score', value: '85%', color: theme.warning },
            { icon: 'clock-outline', label: 'Study Time', value: `${profile.totalStudyHours}h`, color: theme.primary },
            { icon: 'database', label: 'Total Qs', value: profile.totalQuestionsAnswered.toString(), color: theme.success },
            { icon: 'fire', label: 'Streak', value: `${profile.streak} days`, color: theme.danger },
          ].map(stat => (
            <View key={stat.label} style={styles.statGridItem}>
              <MaterialCommunityIcons name={stat.icon as any} size={22} color={stat.color} />
              <Text style={styles.statGridValue}>{stat.value}</Text>
              <Text style={styles.statGridLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (theme: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  scrollContent: { paddingBottom: 20 },

  header: { paddingHorizontal: Spacing.base, paddingTop: Spacing.md, paddingBottom: Spacing.xl },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.md },
  greeting: { fontSize: Typography.sm, color: theme.textSecondary, marginBottom: 2 },
  userName: { fontSize: Typography.xl, fontWeight: Typography.bold, color: theme.textPrimary },
  streakBadge: { alignItems: 'center', backgroundColor: theme.card, borderRadius: Radius.lg, paddingHorizontal: 12, paddingVertical: 8 },
  streakFire: { fontSize: 20 },
  streakNum: { fontSize: Typography.lg, fontWeight: Typography.bold, color: theme.warning },
  streakText: { fontSize: 10, color: theme.textSecondary },

  examCard: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: theme.warningBg, borderRadius: Radius.md, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderWidth: 1, borderColor: theme.warning + '44' },
  examText: { fontSize: Typography.sm, color: theme.textSecondary },
  examHighlight: { color: theme.warning, fontWeight: Typography.semibold },

  readinessCard: { margin: Spacing.base, backgroundColor: theme.card, borderRadius: Radius.xl, padding: Spacing.lg, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ...Shadow.md },
  readinessLeft: { flex: 1, marginRight: Spacing.md },
  readinessSubtitle: { fontSize: Typography.xs, color: theme.textMuted, marginTop: 4, marginBottom: Spacing.md, lineHeight: 16 },

  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statItem: { alignItems: 'center', flex: 1 },
  statNumber: { fontSize: Typography.md, fontWeight: Typography.bold, color: theme.textPrimary },
  statLabel: { fontSize: 10, color: theme.textMuted, marginTop: 2 },
  statDivider: { width: 1, height: 28, backgroundColor: theme.border, marginHorizontal: 8 },

  ringPercent: { fontSize: Typography.xl, fontWeight: Typography.extrabold, color: theme.primary },
  ringLabel: { fontSize: Typography.xs, color: theme.textMuted, marginTop: -2 },

  goalCard: { marginHorizontal: Spacing.base, marginBottom: Spacing.md, backgroundColor: theme.card, borderRadius: Radius.xl, padding: Spacing.lg, ...Shadow.sm },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.md },
  goalSub: { fontSize: Typography.sm, color: theme.textSecondary, marginTop: 4 },
  goalPercent: { fontSize: Typography['2xl'], fontWeight: Typography.extrabold, color: theme.primary },
  goalBarBg: { height: 8, backgroundColor: theme.border, borderRadius: Radius.full, overflow: 'hidden' },
  goalBarFill: { height: '100%', backgroundColor: theme.primary, borderRadius: Radius.full },
  goalMotivation: { fontSize: Typography.xs, color: theme.textMuted, marginTop: Spacing.sm },

  actionRow: { flexDirection: 'row', marginHorizontal: Spacing.base, marginBottom: Spacing.base, gap: Spacing.sm },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: Radius.lg },
  actionBtnPrimary: { backgroundColor: theme.primary },
  actionBtnSecondary: { backgroundColor: theme.dangerBg, borderWidth: 1, borderColor: theme.danger + '44' },
  actionBtnText: { fontSize: Typography.base, fontWeight: Typography.semibold, color: theme.textInverse },

  testWidget: { marginHorizontal: Spacing.base, marginBottom: Spacing.base, backgroundColor: theme.infoBg, borderRadius: Radius.xl, padding: Spacing.lg, borderWidth: 1, borderColor: theme.primary + '33' },
  testWidgetHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  testWidgetTitle: { fontSize: Typography.md, fontWeight: Typography.bold, color: theme.textPrimary },
  testWidgetDesc: { fontSize: Typography.xs, color: theme.textSecondary, marginBottom: Spacing.md },
  testStartBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: theme.primary, paddingVertical: 12, borderRadius: Radius.md },
  testStartBtnText: { fontSize: Typography.sm, fontWeight: Typography.bold, color: theme.textInverse },

  section: { marginBottom: Spacing.base },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, marginBottom: Spacing.sm },
  sectionTitle: { fontSize: Typography.md, fontWeight: Typography.bold, color: theme.textPrimary },
  seeAll: { fontSize: Typography.sm, color: theme.primary },

  categoriesScroll: { paddingLeft: Spacing.base, paddingRight: Spacing.xs },
  categoryCard: { width: 110, backgroundColor: theme.card, borderRadius: Radius.lg, padding: Spacing.sm, marginRight: Spacing.sm, ...Shadow.sm, borderWidth: 1, borderColor: theme.border },
  categoryIconBg: { width: 36, height: 36, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xs },
  categoryName: { fontSize: Typography.xs, fontWeight: Typography.semibold, color: theme.textPrimary, marginBottom: 2 },
  categoryAccuracy: { fontSize: Typography.base, fontWeight: Typography.bold, color: theme.textPrimary, marginBottom: 6 },
  categoryProgressBg: { height: 4, backgroundColor: theme.border, borderRadius: Radius.full, overflow: 'hidden', marginBottom: 4 },
  categoryProgressFill: { height: '100%', borderRadius: Radius.full },
  categoryCount: { fontSize: 10, color: theme.textMuted },

  recentCard: { marginHorizontal: Spacing.base, backgroundColor: theme.card, borderRadius: Radius.xl, overflow: 'hidden', borderWidth: 1, borderColor: theme.border },
  recentItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.base, paddingVertical: Spacing.md, gap: Spacing.sm },
  recentDot: { width: 8, height: 8, borderRadius: 4 },
  recentStem: { fontSize: Typography.sm, color: theme.textPrimary, flex: 1, lineHeight: 18 },
  recentMeta: { fontSize: Typography.xs, color: theme.textMuted, marginTop: 3 },
  recentDivider: { height: 1, backgroundColor: theme.border, marginHorizontal: Spacing.base },
  emptyText: { padding: Spacing.base, color: theme.textMuted, textAlign: 'center', fontSize: Typography.sm },

  statsGrid: { flexDirection: 'row', marginHorizontal: Spacing.base, gap: Spacing.sm },
  statGridItem: { flex: 1, backgroundColor: theme.card, borderRadius: Radius.lg, padding: Spacing.md, alignItems: 'center', gap: 4, borderWidth: 1, borderColor: theme.border },
  statGridValue: { fontSize: Typography.base, fontWeight: Typography.bold, color: theme.textPrimary },
  statGridLabel: { fontSize: 10, color: theme.textMuted, textAlign: 'center' },
});
