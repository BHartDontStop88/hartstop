import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Animated } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { CATEGORIES, QUESTIONS, NursingQuestion } from '@/constants/nursingData';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

type Mode = 'config' | 'test' | 'results';

export default function PracticeTestScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const router = useRouter();

  // Test Config State
  const [mode, setMode] = useState<Mode>('config');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Test Run State
  const [activeQuestions, setActiveQuestions] = useState<NursingQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 mins

  // Setup Test
  const startTest = () => {
    let filtered = QUESTIONS;
    if (selectedCategory !== 'all') {
      filtered = QUESTIONS.filter(q => q.categoryId === selectedCategory);
    }
    // Limit to 10 questions max for demo
    setActiveQuestions(filtered.slice(0, 10));
    setMode('test');
    setTimeLeft(15 * 60);
  };

  // Timer Effect
  useEffect(() => {
    if (mode === 'test' && timeLeft > 0) {
      const timerId = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timerId);
    } else if (timeLeft === 0 && mode === 'test') {
      setMode('results');
    }
  }, [mode, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectAnswer = (optionId: string) => {
    const qid = activeQuestions[currentIndex].id;
    setSelectedAnswers(prev => ({ ...prev, [qid]: optionId }));
  };

  const handleNext = () => {
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex(curr => curr + 1);
    } else {
      setMode('results');
    }
  };

  const currentQuestion = activeQuestions[currentIndex];

  if (mode === 'config') {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <View style={styles.configHeader}>
          <Text style={styles.configTitle}>Test Configuration</Text>
          <Text style={styles.configSub}>Select subjects to include in your session.</Text>
        </View>

        <ScrollView contentContainerStyle={styles.configScroll}>
          <Pressable 
            style={[styles.subjectOption, selectedCategory === 'all' && { borderColor: theme.primary, backgroundColor: theme.primary + '11' }]}
            onPress={() => setSelectedCategory('all')}
          >
            <MaterialCommunityIcons name="view-grid" size={24} color={selectedCategory === 'all' ? theme.primary : theme.textSecondary} />
            <Text style={[styles.subjectOptionText, selectedCategory === 'all' && { color: theme.primary }]}>All Subjects</Text>
            {selectedCategory === 'all' && <MaterialCommunityIcons name="check-circle" size={20} color={theme.primary} />}
          </Pressable>

          {CATEGORIES.map(cat => (
            <Pressable 
              key={cat.id} 
              style={[styles.subjectOption, selectedCategory === cat.id && { borderColor: cat.color, backgroundColor: (cat.color) + '11' }]}
              onPress={() => setSelectedCategory(cat.id)}
            >
              <MaterialCommunityIcons name={cat.icon as any} size={24} color={selectedCategory === cat.id ? cat.color : theme.textSecondary} />
              <Text style={[styles.subjectOptionText, selectedCategory === cat.id && { color: theme.textPrimary }]}>{cat.name}</Text>
              {selectedCategory === cat.id && <MaterialCommunityIcons name="check-circle" size={20} color={cat.color} />}
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.startFooter}>
          <Pressable style={styles.startBtn} onPress={startTest}>
            <Text style={styles.startBtnText}>Start Test</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  if (mode === 'results') {
    const score = activeQuestions.reduce((acc, q) => {
      const isCorrect = selectedAnswers[q.id] === q.correctAnswerId;
      return acc + (isCorrect ? 1 : 0);
    }, 0);
    const percent = Math.round((score / Math.max(activeQuestions.length, 1)) * 100);

    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl }}>
          <MaterialCommunityIcons name="check-decagram" size={64} color={theme.success} style={{ marginBottom: Spacing.md }} />
          <Text style={styles.resultsTitle}>Test Complete!</Text>
          <Text style={styles.resultsScore}>{percent}%</Text>
          <Text style={styles.resultsSub}>You got {score} out of {activeQuestions.length} correct.</Text>
          
          <Pressable style={styles.startBtn} onPress={() => router.back()}>
            <Text style={styles.startBtnText}>Return to Dashboard</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  if (!currentQuestion) return <View style={styles.container} />;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Test Header */}
      <View style={styles.testHeader}>
        <View>
          <Text style={styles.testProgressText}>Question {currentIndex + 1} of {activeQuestions.length}</Text>
        </View>
        <View style={styles.timerBadge}>
          <MaterialCommunityIcons name="clock-outline" size={16} color={timeLeft < 60 ? theme.danger : theme.textPrimary} />
          <Text style={[styles.timerText, timeLeft < 60 && { color: theme.danger }]}>{formatTime(timeLeft)}</Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${((currentIndex + 1) / activeQuestions.length) * 100}%` as any }]} />
      </View>

      <ScrollView contentContainerStyle={styles.testScroll}>
        <Text style={styles.questionStem}>{currentQuestion.stem}</Text>
        
        <View style={styles.optionsContainer}>
          {currentQuestion.options.map(option => {
            const isSelected = selectedAnswers[currentQuestion.id] === option.id;
            return (
              <Pressable
                key={option.id}
                style={[
                  styles.optionCard,
                  isSelected && { borderColor: theme.primary, backgroundColor: theme.primary + '11' }
                ]}
                onPress={() => handleSelectAnswer(option.id)}
              >
                <View style={[styles.radioOutline, isSelected && { borderColor: theme.primary }]}>
                  {isSelected && <View style={[styles.radioFill, { backgroundColor: theme.primary }]} />}
                </View>
                <Text style={styles.optionText}>{option.text}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Footer controls */}
      <View style={styles.testFooter}>
        <Pressable 
          style={[styles.nextBtn, !selectedAnswers[currentQuestion.id] && { opacity: 0.5 }]} 
          disabled={!selectedAnswers[currentQuestion.id]}
          onPress={handleNext}
        >
          <Text style={styles.nextBtnText}>
            {currentIndex === activeQuestions.length - 1 ? 'Submit Test' : 'Next Question'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const getStyles = (theme: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  
  // Config Mode
  configHeader: { padding: Spacing.xl, paddingBottom: Spacing.md },
  configTitle: { fontSize: Typography.xl, fontWeight: Typography.bold, color: theme.textPrimary, marginBottom: 4 },
  configSub: { fontSize: Typography.sm, color: theme.textSecondary },
  configScroll: { padding: Spacing.base, gap: Spacing.sm },
  subjectOption: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.lg, borderRadius: Radius.lg, backgroundColor: theme.card, borderWidth: 2, borderColor: theme.border },
  subjectOptionText: { flex: 1, fontSize: Typography.base, fontWeight: Typography.semibold, color: theme.textPrimary },
  startFooter: { padding: Spacing.xl, backgroundColor: theme.surface, borderTopWidth: 1, borderColor: theme.border },
  startBtn: { backgroundColor: theme.primary, paddingVertical: 16, borderRadius: Radius.lg, alignItems: 'center' },
  startBtnText: { color: theme.textInverse, fontSize: Typography.base, fontWeight: Typography.bold },

  // Test Mode
  testHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.base },
  testProgressText: { fontSize: Typography.md, fontWeight: Typography.bold, color: theme.textPrimary },
  timerBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: theme.card, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full, borderWidth: 1, borderColor: theme.border },
  timerText: { fontSize: Typography.sm, fontWeight: Typography.bold, color: theme.textPrimary, fontVariant: ['tabular-nums'] },
  progressBarBg: { height: 4, backgroundColor: theme.border, width: '100%' },
  progressBarFill: { height: '100%', backgroundColor: theme.primary },
  testScroll: { padding: Spacing.base },
  questionStem: { fontSize: Typography.lg, lineHeight: 26, color: theme.textPrimary, marginVertical: Spacing.lg },
  optionsContainer: { gap: Spacing.sm },
  optionCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, padding: Spacing.md, borderRadius: Radius.lg, backgroundColor: theme.card, borderWidth: 2, borderColor: theme.border },
  radioOutline: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: theme.textMuted, alignItems: 'center', justifyContent: 'center' },
  radioFill: { width: 10, height: 10, borderRadius: 5 },
  optionText: { flex: 1, fontSize: Typography.base, color: theme.textPrimary, lineHeight: 22 },
  testFooter: { padding: Spacing.lg, backgroundColor: theme.surface, borderTopWidth: 1, borderColor: theme.border },
  nextBtn: { backgroundColor: theme.primary, paddingVertical: 16, borderRadius: Radius.lg, alignItems: 'center' },
  nextBtnText: { color: theme.textInverse, fontSize: Typography.base, fontWeight: Typography.bold },

  // Results
  resultsTitle: { fontSize: Typography['3xl'], fontWeight: Typography.bold, color: theme.textPrimary },
  resultsScore: { fontSize: 64, fontWeight: Typography.extrabold, color: theme.primary, marginVertical: Spacing.sm },
  resultsSub: { fontSize: Typography.base, color: theme.textSecondary, marginBottom: Spacing.xl },
});
