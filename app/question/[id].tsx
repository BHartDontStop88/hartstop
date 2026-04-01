import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { QUESTIONS, CATEGORIES } from '@/constants/nursingData';

const { width } = Dimensions.get('window');

export default function QuestionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const question = QUESTIONS.find(q => q.id === id) ?? QUESTIONS[0];
  const category = CATEGORIES.find(c => c.id === question.categoryId);

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showRationale, setShowRationale] = useState(false);
  const [flagged, setFlagged] = useState(question.status === 'flagged');

  const rationaleAnim = useRef(new Animated.Value(0)).current;

  const isCorrect = selectedAnswer === question.correctAnswerId;

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setSubmitted(true);
  };

  const toggleRationale = () => {
    const toValue = showRationale ? 0 : 1;
    setShowRationale(!showRationale);
    Animated.timing(rationaleAnim, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const getOptionStyle = (optionId: string) => {
    if (!submitted) {
      return selectedAnswer === optionId ? styles.optionSelected : styles.option;
    }
    if (optionId === question.correctAnswerId) return styles.optionCorrect;
    if (optionId === selectedAnswer && optionId !== question.correctAnswerId) return styles.optionIncorrect;
    return styles.optionDim;
  };

  const getOptionTextStyle = (optionId: string) => {
    if (!submitted) return styles.optionText;
    if (optionId === question.correctAnswerId) return styles.optionTextCorrect;
    if (optionId === selectedAnswer && optionId !== question.correctAnswerId) return styles.optionTextIncorrect;
    return styles.optionTextDim;
  };

  const currentIndex = QUESTIONS.findIndex(q => q.id === question.id);
  const nextQuestion = QUESTIONS[currentIndex + 1];

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Meta Bar */}
        <View style={styles.metaBar}>
          <View style={[styles.categoryBadge, { borderColor: category?.color + '88' }]}>
            <MaterialCommunityIcons name={category?.icon as any} size={14} color={category?.color} />
            <Text style={[styles.categoryText, { color: category?.color }]}>{category?.shortName}</Text>
          </View>

          <View style={[styles.diffBadge, {
            backgroundColor: question.difficulty === 'Easy' ? Colors.successBg : question.difficulty === 'Medium' ? Colors.warningBg : Colors.dangerBg
          }]}>
            <Text style={[styles.diffText, {
              color: question.difficulty === 'Easy' ? Colors.success : question.difficulty === 'Medium' ? Colors.warning : Colors.danger
            }]}>{question.difficulty}</Text>
          </View>

          <Pressable onPress={() => setFlagged(!flagged)} style={{ marginLeft: 'auto' }}>
            <MaterialCommunityIcons
              name={flagged ? 'flag' : 'flag-outline'}
              size={22}
              color={flagged ? Colors.warning : Colors.textMuted}
            />
          </Pressable>
        </View>

        {/* Body System Tag */}
        <View style={styles.bodySystemRow}>
          <MaterialCommunityIcons name="human" size={12} color={Colors.textMuted} />
          <Text style={styles.bodySystemText}>System: {question.systemBody}</Text>
        </View>

        {/* Question Stem */}
        <View style={styles.stemCard}>
          <Text style={styles.stemText}>{question.stem}</Text>
        </View>

        {/* Answer Options */}
        <View style={styles.optionsContainer}>
          {question.options.map(option => (
            <Pressable
              key={option.id}
              style={({ pressed }) => [getOptionStyle(option.id), pressed && !submitted && { opacity: 0.85 }]}
              onPress={() => !submitted && setSelectedAnswer(option.id)}
            >
              <View style={[
                styles.optionLabel,
                {
                  backgroundColor: !submitted
                    ? selectedAnswer === option.id ? Colors.primary : Colors.border
                    : option.id === question.correctAnswerId
                    ? Colors.success
                    : option.id === selectedAnswer
                    ? Colors.danger
                    : Colors.border,
                }
              ]}>
                <Text style={[styles.optionLabelText, { color: '#fff' }]}>{option.label}</Text>
              </View>
              <Text style={getOptionTextStyle(option.id)}>{option.text}</Text>
              {submitted && option.id === question.correctAnswerId && (
                <MaterialCommunityIcons name="check-circle" size={18} color={Colors.success} style={{ marginLeft: 'auto' }} />
              )}
              {submitted && option.id === selectedAnswer && option.id !== question.correctAnswerId && (
                <MaterialCommunityIcons name="close-circle" size={18} color={Colors.danger} style={{ marginLeft: 'auto' }} />
              )}
            </Pressable>
          ))}
        </View>

        {/* Result Banner */}
        {submitted && (
          <LinearGradient
            colors={isCorrect ? ['#1A3A28', '#0D1117'] : ['#3A1A1A', '#0D1117']}
            style={styles.resultBanner}
          >
            <MaterialCommunityIcons
              name={isCorrect ? 'check-circle' : 'close-circle'}
              size={28}
              color={isCorrect ? Colors.success : Colors.danger}
            />
            <View>
              <Text style={[styles.resultTitle, { color: isCorrect ? Colors.success : Colors.danger }]}>
                {isCorrect ? 'Correct!' : 'Incorrect'}
              </Text>
              <Text style={styles.resultSub}>
                {isCorrect ? 'Great work! You selected the right answer.' : `The correct answer is ${question.correctAnswerId}.`}
              </Text>
            </View>
          </LinearGradient>
        )}

        {/* Rationale (expandable) */}
        {submitted && (
          <View style={styles.rationaleContainer}>
            <Pressable style={styles.rationaleToggle} onPress={toggleRationale}>
              <MaterialCommunityIcons name="lightbulb-on-outline" size={18} color={Colors.primary} />
              <Text style={styles.rationaleToggleText}>
                {showRationale ? 'Hide Rationale' : 'View Rationale'}
              </Text>
              <MaterialCommunityIcons
                name={showRationale ? 'chevron-up' : 'chevron-down'}
                size={18}
                color={Colors.primary}
              />
            </Pressable>

            {showRationale && (
              <View style={styles.rationaleContent}>
                <Text style={styles.rationaleTitle}>Explanation</Text>
                <Text style={styles.rationaleText}>{question.rationale}</Text>

                <Text style={styles.rationaleSubheading}>Option Analysis</Text>
                {question.options.map(opt => (
                  <View key={opt.id} style={styles.rationaleOption}>
                    <View style={[styles.rationaleOptBadge, {
                      backgroundColor: opt.id === question.correctAnswerId ? Colors.successBg : Colors.card
                    }]}>
                      <Text style={[styles.rationaleOptLabel, { color: opt.id === question.correctAnswerId ? Colors.success : Colors.textMuted }]}>
                        {opt.label}
                      </Text>
                    </View>
                    <Text style={styles.rationaleOptText}>{question.rationaleOptions[opt.id]}</Text>
                  </View>
                ))}

                {/* Concepts */}
                <View style={styles.conceptsRow}>
                  {question.concepts.map(c => (
                    <View key={c} style={styles.conceptChip}>
                      <Text style={styles.conceptText}>{c}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        )}

        {/* Buttons */}
        <View style={styles.btnRow}>
          {!submitted ? (
            <Pressable
              style={[styles.submitBtn, !selectedAnswer && styles.submitBtnDisabled]}
              onPress={handleSubmit}
              disabled={!selectedAnswer}
            >
              <Text style={styles.submitBtnText}>Submit Answer</Text>
            </Pressable>
          ) : (
            <View style={styles.submittedBtns}>
              <Pressable style={styles.reviewBtn} onPress={() => router.back()}>
                <MaterialCommunityIcons name="arrow-left" size={18} color={Colors.textSecondary} />
                <Text style={styles.reviewBtnText}>Question Bank</Text>
              </Pressable>
              {nextQuestion && (
                <Pressable
                  style={styles.nextBtn}
                  onPress={() => {
                    router.replace(`/question/${nextQuestion.id}`);
                  }}
                >
                  <Text style={styles.nextBtnText}>Next Question</Text>
                  <MaterialCommunityIcons name="arrow-right" size={18} color="#fff" />
                </Pressable>
              )}
            </View>
          )}
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: Spacing.base },

  // Meta
  metaBar: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.sm },
  categoryBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full, borderWidth: 1, backgroundColor: Colors.card },
  categoryText: { fontSize: Typography.xs, fontWeight: Typography.semibold },
  diffBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  diffText: { fontSize: Typography.xs, fontWeight: Typography.semibold },

  bodySystemRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: Spacing.sm },
  bodySystemText: { fontSize: Typography.xs, color: Colors.textMuted },

  // Stem
  stemCard: { backgroundColor: Colors.card, borderRadius: Radius.xl, padding: Spacing.lg, marginBottom: Spacing.md, borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
  stemText: { fontSize: Typography.base, color: Colors.textPrimary, lineHeight: 24, fontWeight: Typography.medium },

  // Options
  optionsContainer: { gap: Spacing.sm, marginBottom: Spacing.md },
  option: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm, backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1.5, borderColor: Colors.border },
  optionSelected: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm, backgroundColor: Colors.infoBg, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1.5, borderColor: Colors.primary },
  optionCorrect: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm, backgroundColor: Colors.successBg, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1.5, borderColor: Colors.success },
  optionIncorrect: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm, backgroundColor: Colors.dangerBg, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1.5, borderColor: Colors.danger },
  optionDim: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm, backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1.5, borderColor: Colors.border, opacity: 0.5 },
  optionLabel: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  optionLabelText: { fontSize: Typography.sm, fontWeight: Typography.bold },
  optionText: { flex: 1, fontSize: Typography.sm, color: Colors.textPrimary, lineHeight: 20, paddingTop: 4 },
  optionTextCorrect: { flex: 1, fontSize: Typography.sm, color: Colors.success, lineHeight: 20, paddingTop: 4, fontWeight: Typography.semibold },
  optionTextIncorrect: { flex: 1, fontSize: Typography.sm, color: Colors.danger, lineHeight: 20, paddingTop: 4, fontWeight: Typography.semibold },
  optionTextDim: { flex: 1, fontSize: Typography.sm, color: Colors.textMuted, lineHeight: 20, paddingTop: 4 },

  // Result Banner
  resultBanner: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, borderRadius: Radius.xl, padding: Spacing.lg, marginBottom: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  resultTitle: { fontSize: Typography.md, fontWeight: Typography.bold },
  resultSub: { fontSize: Typography.sm, color: Colors.textSecondary, marginTop: 2 },

  // Rationale
  rationaleContainer: { backgroundColor: Colors.card, borderRadius: Radius.xl, overflow: 'hidden', marginBottom: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  rationaleToggle: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: Spacing.md },
  rationaleToggleText: { flex: 1, fontSize: Typography.sm, color: Colors.primary, fontWeight: Typography.semibold },
  rationaleContent: { padding: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.border },
  rationaleTitle: { fontSize: Typography.sm, fontWeight: Typography.bold, color: Colors.primary, marginBottom: Spacing.sm },
  rationaleText: { fontSize: Typography.sm, color: Colors.textPrimary, lineHeight: 22, marginBottom: Spacing.md },
  rationaleSubheading: { fontSize: Typography.xs, fontWeight: Typography.bold, color: Colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: Spacing.sm },
  rationaleOption: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm, marginBottom: Spacing.sm },
  rationaleOptBadge: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  rationaleOptLabel: { fontSize: Typography.xs, fontWeight: Typography.bold },
  rationaleOptText: { flex: 1, fontSize: Typography.xs, color: Colors.textSecondary, lineHeight: 18, paddingTop: 4 },
  conceptsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: Spacing.sm },
  conceptChip: { paddingHorizontal: 10, paddingVertical: 4, backgroundColor: Colors.infoBg, borderRadius: Radius.full, borderWidth: 1, borderColor: Colors.primary + '44' },
  conceptText: { fontSize: 10, color: Colors.primary, fontWeight: Typography.semibold },

  // Buttons
  btnRow: { marginTop: Spacing.sm },
  submitBtn: { backgroundColor: Colors.primary, borderRadius: Radius.lg, paddingVertical: 16, alignItems: 'center' },
  submitBtnDisabled: { backgroundColor: Colors.border, opacity: 0.6 },
  submitBtnText: { fontSize: Typography.md, fontWeight: Typography.bold, color: '#fff' },
  submittedBtns: { flexDirection: 'row', gap: Spacing.sm },
  reviewBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: Colors.card, borderRadius: Radius.lg, paddingVertical: 14, borderWidth: 1, borderColor: Colors.border },
  reviewBtnText: { fontSize: Typography.sm, color: Colors.textSecondary, fontWeight: Typography.medium },
  nextBtn: { flex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: Colors.primary, borderRadius: Radius.lg, paddingVertical: 14 },
  nextBtnText: { fontSize: Typography.sm, color: '#fff', fontWeight: Typography.bold },
});
