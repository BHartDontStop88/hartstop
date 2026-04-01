import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  FlatList,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { CATEGORIES, QUESTIONS } from '@/constants/nursingData';
import type { NursingCategory, QuestionStatus } from '@/constants/nursingData';

const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'] as const;
const STATUSES = ['All', 'Unanswered', 'Correct', 'Incorrect', 'Flagged'] as const;

function statusColor(status: QuestionStatus) {
  switch (status) {
    case 'correct': return Colors.success;
    case 'incorrect': return Colors.danger;
    case 'flagged': return Colors.warning;
    default: return Colors.textMuted;
  }
}

function statusIcon(status: QuestionStatus) {
  switch (status) {
    case 'correct': return 'check-circle';
    case 'incorrect': return 'close-circle';
    case 'flagged': return 'flag';
    default: return 'circle-outline';
  }
}

// ─── Category Grid Card ──────────────────────
function CategoryGridCard({ category, onPress }: { category: NursingCategory; onPress: () => void }) {
  const accuracy = Math.round((category.correct / Math.max(category.completed, 1)) * 100);
  const completion = Math.round((category.completed / category.totalQuestions) * 100);

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.catGridCard, pressed && { opacity: 0.8 }]}>
      <View style={[styles.catGridIconBg, { backgroundColor: category.color + '22' }]}>
        <MaterialCommunityIcons name={category.icon as any} size={26} color={category.color} />
      </View>
      <Text style={styles.catGridName}>{category.name}</Text>
      <Text style={styles.catGridCount}>{category.totalQuestions} questions</Text>

      <View style={styles.catGridRow}>
        <Text style={[styles.catGridAccuracy, { color: accuracy >= 75 ? Colors.success : accuracy >= 60 ? Colors.warning : Colors.danger }]}>
          {category.completed > 0 ? `${accuracy}%` : 'New'}
        </Text>
        <Text style={styles.catGridCompleted}>{category.completed} done</Text>
      </View>

      <View style={styles.catProgressBg}>
        <View style={[styles.catProgressFill, { width: `${completion}%` as any, backgroundColor: category.color }]} />
      </View>
    </Pressable>
  );
}

// ─── Selected Category Questions ─────────────
function QuestionList({ categoryId, onBack }: { categoryId: string; onBack: () => void }) {
  const router = useRouter();
  const questions = QUESTIONS.filter(q => q.categoryId === categoryId);
  const category = CATEGORIES.find(c => c.id === categoryId)!;

  return (
    <View style={{ flex: 1 }}>
      <Pressable style={styles.backBtn} onPress={onBack}>
        <MaterialCommunityIcons name="arrow-left" size={20} color={Colors.primary} />
        <Text style={styles.backText}>{category.name}</Text>
      </Pressable>

      <FlatList
        data={questions}
        keyExtractor={q => q.id}
        contentContainerStyle={styles.questionListContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No questions match your filters.</Text>
        }
        renderItem={({ item: q, index }) => (
          <Pressable
            style={({ pressed }) => [styles.questionRow, pressed && { opacity: 0.8 }]}
            onPress={() => router.push(`/question/${q.id}`)}
          >
            <View style={styles.questionRowLeft}>
              <View style={[styles.qNumber, { backgroundColor: category.color + '22' }]}>
                <Text style={[styles.qNumberText, { color: category.color }]}>{index + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.qStem} numberOfLines={2}>{q.stem}</Text>
                <View style={styles.qMeta}>
                  <View style={[styles.diffBadge, {
                    backgroundColor: q.difficulty === 'Easy' ? Colors.successBg : q.difficulty === 'Medium' ? Colors.warningBg : Colors.dangerBg
                  }]}>
                    <Text style={[styles.diffText, {
                      color: q.difficulty === 'Easy' ? Colors.success : q.difficulty === 'Medium' ? Colors.warning : Colors.danger
                    }]}>{q.difficulty}</Text>
                  </View>
                  {q.concepts.slice(0, 1).map(c => (
                    <Text key={c} style={styles.conceptTag}>{c}</Text>
                  ))}
                </View>
              </View>
            </View>
            <MaterialCommunityIcons
              name={statusIcon(q.status) as any}
              size={20}
              color={statusColor(q.status)}
            />
          </Pressable>
        )}
      />
    </View>
  );
}

// ─── Main Question Bank ───────────────────────
export default function QuestionsScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [diffFilter, setDiffFilter] = useState<string>('All');

  const filteredCategories = CATEGORIES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedCategory) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <QuestionList categoryId={selectedCategory} onBack={() => setSelectedCategory(null)} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Question Bank</Text>
        <Text style={styles.headerSub}>
          {QUESTIONS.length} questions across {CATEGORIES.length} categories
        </Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <MaterialCommunityIcons name="magnify" size={20} color={Colors.textMuted} style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search categories..."
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <Pressable onPress={() => setSearch('')}>
            <MaterialCommunityIcons name="close-circle" size={18} color={Colors.textMuted} />
          </Pressable>
        )}
      </View>

      {/* Filter Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow} contentContainerStyle={{ paddingHorizontal: Spacing.base, gap: 8, paddingVertical: 4 }}>
        {DIFFICULTIES.map(diff => (
          <Pressable
            key={diff}
            style={[styles.filterChip, diffFilter === diff && styles.filterChipActive]}
            onPress={() => setDiffFilter(diff)}
          >
            <Text style={[styles.filterChipText, diffFilter === diff && styles.filterChipTextActive]}>{diff}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Category Grid */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gridContent}>
        {/* Summary bar */}
        <View style={styles.summaryBar}>
          {[
            { label: 'Answered', value: QUESTIONS.filter(q => q.status !== 'unanswered').length, color: Colors.primary },
            { label: 'Correct', value: QUESTIONS.filter(q => q.status === 'correct').length, color: Colors.success },
            { label: 'Incorrect', value: QUESTIONS.filter(q => q.status === 'incorrect').length, color: Colors.danger },
          ].map(s => (
            <View key={s.label} style={styles.summaryItem}>
              <Text style={[styles.summaryValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.summaryLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Grid */}
        <View style={styles.grid}>
          {filteredCategories.map(cat => (
            <CategoryGridCard
              key={cat.id}
              category={cat}
              onPress={() => setSelectedCategory(cat.id)}
            />
          ))}
        </View>

        {filteredCategories.length === 0 && (
          <Text style={styles.emptyText}>No categories found for "{search}"</Text>
        )}
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  header: { paddingHorizontal: Spacing.base, paddingTop: Spacing.md, paddingBottom: Spacing.sm },
  headerTitle: { fontSize: Typography['2xl'], fontWeight: Typography.extrabold, color: Colors.textPrimary },
  headerSub: { fontSize: Typography.sm, color: Colors.textSecondary, marginTop: 4 },

  searchContainer: { flexDirection: 'row', alignItems: 'center', marginHorizontal: Spacing.base, marginBottom: Spacing.sm, backgroundColor: Colors.card, borderRadius: Radius.lg, paddingHorizontal: Spacing.md, paddingVertical: 10, borderWidth: 1, borderColor: Colors.border },
  searchInput: { flex: 1, fontSize: Typography.base, color: Colors.textPrimary, padding: 0 },

  filterRow: { marginBottom: Spacing.sm, maxHeight: 48 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: Radius.full, backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border },
  filterChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  filterChipText: { fontSize: Typography.sm, color: Colors.textSecondary, fontWeight: Typography.medium },
  filterChipTextActive: { color: Colors.textInverse, fontWeight: Typography.semibold },

  // Grid
  gridContent: { paddingHorizontal: Spacing.base },
  summaryBar: { flexDirection: 'row', backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.md, marginBottom: Spacing.base, borderWidth: 1, borderColor: Colors.border },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryValue: { fontSize: Typography.xl, fontWeight: Typography.extrabold },
  summaryLabel: { fontSize: Typography.xs, color: Colors.textMuted, marginTop: 2 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  catGridCard: { width: '48%', backgroundColor: Colors.card, borderRadius: Radius.xl, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
  catGridIconBg: { width: 44, height: 44, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.sm },
  catGridName: { fontSize: Typography.sm, fontWeight: Typography.bold, color: Colors.textPrimary, marginBottom: 2 },
  catGridCount: { fontSize: Typography.xs, color: Colors.textMuted, marginBottom: Spacing.sm },
  catGridRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  catGridAccuracy: { fontSize: Typography.base, fontWeight: Typography.bold },
  catGridCompleted: { fontSize: Typography.xs, color: Colors.textMuted },
  catProgressBg: { height: 4, backgroundColor: Colors.border, borderRadius: Radius.full, overflow: 'hidden' },
  catProgressFill: { height: '100%', borderRadius: Radius.full },

  // Question List
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: Spacing.base, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  backText: { fontSize: Typography.md, fontWeight: Typography.bold, color: Colors.primary },

  questionListContent: { paddingHorizontal: Spacing.base, paddingTop: Spacing.sm, paddingBottom: 20 },
  questionRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.md, marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.border },
  questionRowLeft: { flex: 1, flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm },
  qNumber: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  qNumberText: { fontSize: Typography.sm, fontWeight: Typography.bold },
  qStem: { fontSize: Typography.sm, color: Colors.textPrimary, lineHeight: 20, marginBottom: 6 },
  qMeta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  diffBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: Radius.full },
  diffText: { fontSize: 10, fontWeight: Typography.semibold },
  conceptTag: { fontSize: 10, color: Colors.textMuted },

  emptyText: { textAlign: 'center', color: Colors.textMuted, fontSize: Typography.sm, marginTop: Spacing['2xl'], padding: Spacing.base },
});
