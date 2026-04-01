import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { DAILY_SCORES, CATEGORY_ACCURACY, USER_PROFILE } from '@/constants/nursingData';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - Spacing.base * 2 - Spacing.lg * 2;
const CHART_HEIGHT = 140;

// ─── Mini Line Chart (custom, no external chart lib needed) ──
function LineChart() {
  const scores = DAILY_SCORES;
  const maxVal = 100;
  const minVal = 40;
  const range = maxVal - minVal;
  const pointSpacing = CHART_WIDTH / (scores.length - 1);

  const points = scores.map((s, i) => ({
    x: i * pointSpacing,
    y: CHART_HEIGHT - ((s.score - minVal) / range) * CHART_HEIGHT,
    score: s.score,
    date: s.date,
  }));

  // Build SVG path
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const fillD = `${pathD} L${points[points.length - 1].x},${CHART_HEIGHT} L0,${CHART_HEIGHT} Z`;

  return (
    <View>
      {/* Y-axis labels */}
      <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
        <View style={{ width: 36, height: CHART_HEIGHT, justifyContent: 'space-between', alignItems: 'flex-end', paddingRight: 6 }}>
          {[100, 80, 60, 40].map(v => (
            <Text key={v} style={styles.chartAxisLabel}>{v}%</Text>
          ))}
        </View>

        {/* Chart area using absolute positioned views */}
        <View style={{ flex: 1, height: CHART_HEIGHT, position: 'relative' }}>
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map(pct => (
            <View key={pct} style={[styles.gridLine, { top: CHART_HEIGHT * pct }]} />
          ))}

          {/* Data bars (simplified bar chart style) */}
          {scores.map((s, i) => {
            const barHeight = ((s.score - minVal) / range) * CHART_HEIGHT;
            const barWidth = Math.max(CHART_WIDTH / scores.length - 4, 6);
            return (
              <View
                key={s.date}
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: i * (CHART_WIDTH / scores.length) + ((CHART_WIDTH / scores.length - barWidth) / 2),
                  width: barWidth,
                  height: barHeight,
                  backgroundColor: s.score >= 80 ? Colors.success : s.score >= 70 ? Colors.primary : Colors.warning,
                  borderRadius: 2,
                  opacity: 0.85,
                }}
              />
            );
          })}

          {/* Target line at 75% */}
          <View style={[styles.targetLine, { top: CHART_HEIGHT - ((75 - minVal) / range) * CHART_HEIGHT }]} />
        </View>
      </View>

      {/* X-axis labels (show every 3rd) */}
      <View style={{ flexDirection: 'row', paddingLeft: 36, marginTop: 4 }}>
        {scores.map((s, i) => (
          <Text
            key={s.date}
            style={[styles.chartAxisLabel, { flex: 1, textAlign: 'center', display: i % 3 === 0 ? 'flex' : 'none' }]}
            numberOfLines={1}
          >
            {s.date.replace('Mar ', 'M').replace('Apr ', 'A')}
          </Text>
        ))}
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: Colors.success }]} />
          <Text style={styles.legendText}>≥80% (Strong)</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: Colors.primary }]} />
          <Text style={styles.legendText}>≥70% (Good)</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={styles.targetDot} />
          <Text style={styles.legendText}>75% Target</Text>
        </View>
      </View>
    </View>
  );
}

// ─── Category Accuracy Bars ───────────────────
function CategoryBars() {
  const sorted = [...CATEGORY_ACCURACY].sort((a, b) => b.accuracy - a.accuracy);

  return (
    <View>
      {sorted.map(item => (
        <View key={item.category} style={styles.catBarRow}>
          <Text style={styles.catBarName} numberOfLines={1}>{item.category}</Text>
          <View style={styles.catBarTrack}>
            <View style={[
              styles.catBarFill,
              {
                width: `${item.accuracy}%` as any,
                backgroundColor: item.accuracy >= 80 ? Colors.success : item.accuracy >= 70 ? Colors.primary : Colors.warning,
              }
            ]} />
          </View>
          <Text style={[styles.catBarPct, {
            color: item.accuracy >= 80 ? Colors.success : item.accuracy >= 70 ? Colors.primary : Colors.warning
          }]}>{item.accuracy}%</Text>
        </View>
      ))}
    </View>
  );
}

// ─── Main Performance Screen ──────────────────
export default function PerformanceScreen() {
  const [heatIntensities] = useState(() =>
    Array.from({ length: 35 }, () => Math.random())
  );
  const profile = USER_PROFILE;
  const latestScore = DAILY_SCORES[DAILY_SCORES.length - 1].score;
  const trend = latestScore - DAILY_SCORES[DAILY_SCORES.length - 8].score;
  const totalAnswered = DAILY_SCORES.reduce((s, d) => s + d.questionsAttempted, 0);

  const weakAreas = CATEGORY_ACCURACY
    .filter(c => c.accuracy < 75)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 3);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Performance</Text>
          <Text style={styles.headerSub}>Track your progress over time</Text>
        </View>

        {/* Summary Cards */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.summaryScroll}>
          {[
            { label: 'Average Score', value: `${profile.averageScore}%`, icon: 'target', color: Colors.primary, bg: Colors.infoBg },
            { label: 'Latest Score', value: `${latestScore}%`, icon: 'trending-up', color: Colors.success, bg: Colors.successBg },
            { label: '14-Day Trend', value: `+${trend}%`, icon: 'chart-line', color: Colors.warning, bg: Colors.warningBg },
            { label: 'Questions', value: totalAnswered.toString(), icon: 'database-check', color: Colors.danger, bg: Colors.dangerBg },
          ].map(card => (
            <View key={card.label} style={[styles.summaryCard, { backgroundColor: card.bg, borderColor: card.color + '44' }]}>
              <MaterialCommunityIcons name={card.icon as any} size={22} color={card.color} />
              <Text style={[styles.summaryValue, { color: card.color }]}>{card.value}</Text>
              <Text style={styles.summaryLabel}>{card.label}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Score Over Time */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Score Over Time</Text>
            <Text style={styles.chartSubtitle}>Last 14 days</Text>
          </View>
          <LineChart />
        </View>

        {/* Category Accuracy */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Category Accuracy</Text>
            <Text style={styles.chartSubtitle}>All time</Text>
          </View>
          <CategoryBars />
        </View>

        {/* Weakness Analysis */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Focus Areas</Text>
            <Text style={styles.chartSubtitle}>Needs improvement</Text>
          </View>
          {weakAreas.map((area, idx) => (
            <View key={area.category} style={styles.weakItem}>
              <View style={[styles.weakRank, {
                backgroundColor: idx === 0 ? Colors.dangerBg : idx === 1 ? Colors.warningBg : Colors.infoBg
              }]}>
                <Text style={[styles.weakRankText, {
                  color: idx === 0 ? Colors.danger : idx === 1 ? Colors.warning : Colors.primary
                }]}>#{idx + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.weakCategory}>{area.category}</Text>
                <Text style={styles.weakDetail}>{area.questions} answered · {area.accuracy}% accuracy</Text>
              </View>
              <MaterialCommunityIcons
                name={idx === 0 ? 'alert-circle' : idx === 1 ? 'alert' : 'information'}
                size={20}
                color={idx === 0 ? Colors.danger : idx === 1 ? Colors.warning : Colors.primary}
              />
            </View>
          ))}
        </View>

        {/* Study Heatmap placeholder */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Study Calendar</Text>
            <Text style={styles.chartSubtitle}>March – April 2026</Text>
          </View>
          <View style={styles.heatmapGrid}>
            {heatIntensities.map((intensity, i) => {
              return (
                <View
                  key={i}
                  style={[
                    styles.heatCell,
                    {
                      backgroundColor: intensity > 0.7
                        ? Colors.primary
                        : intensity > 0.5
                        ? Colors.primary + '88'
                        : intensity > 0.3
                        ? Colors.primary + '44'
                        : Colors.border,
                    },
                  ]}
                />
              );
            })}
          </View>
          <View style={styles.heatLegend}>
            <Text style={styles.heatLegendText}>Less</Text>
            {[Colors.border, Colors.primary + '44', Colors.primary + '88', Colors.primary].map(c => (
              <View key={c} style={[styles.heatCell, { backgroundColor: c, margin: 2 }]} />
            ))}
            <Text style={styles.heatLegendText}>More</Text>
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingBottom: 20 },

  header: { paddingHorizontal: Spacing.base, paddingTop: Spacing.md, paddingBottom: Spacing.sm },
  headerTitle: { fontSize: Typography['2xl'], fontWeight: Typography.extrabold, color: Colors.textPrimary },
  headerSub: { fontSize: Typography.sm, color: Colors.textSecondary, marginTop: 4 },

  // Summary scroll
  summaryScroll: { paddingHorizontal: Spacing.base, paddingBottom: Spacing.sm, gap: Spacing.sm },
  summaryCard: { width: 120, borderRadius: Radius.xl, padding: Spacing.md, alignItems: 'center', gap: 6, borderWidth: 1, ...Shadow.sm },
  summaryValue: { fontSize: Typography.lg, fontWeight: Typography.extrabold },
  summaryLabel: { fontSize: 10, color: Colors.textMuted, textAlign: 'center' },

  // Chart Card
  chartCard: { marginHorizontal: Spacing.base, marginBottom: Spacing.md, backgroundColor: Colors.card, borderRadius: Radius.xl, padding: Spacing.lg, borderWidth: 1, borderColor: Colors.border, ...Shadow.sm },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  chartTitle: { fontSize: Typography.md, fontWeight: Typography.bold, color: Colors.textPrimary },
  chartSubtitle: { fontSize: Typography.xs, color: Colors.textMuted },

  // Line chart
  chartAxisLabel: { fontSize: 9, color: Colors.textMuted },
  gridLine: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: Colors.border + '88' },
  targetLine: { position: 'absolute', left: 0, right: 0, height: 1.5, backgroundColor: Colors.warning, opacity: 0.7 },
  legendRow: { flexDirection: 'row', gap: 12, marginTop: Spacing.sm, flexWrap: 'wrap' },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  targetDot: { width: 14, height: 2, backgroundColor: Colors.warning },
  legendText: { fontSize: 10, color: Colors.textMuted },

  // Category bars
  catBarRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 8 },
  catBarName: { width: 80, fontSize: Typography.xs, color: Colors.textSecondary },
  catBarTrack: { flex: 1, height: 8, backgroundColor: Colors.border, borderRadius: Radius.full, overflow: 'hidden' },
  catBarFill: { height: '100%', borderRadius: Radius.full },
  catBarPct: { width: 36, fontSize: Typography.xs, fontWeight: Typography.bold, textAlign: 'right' },

  // Weakness
  weakItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.border },
  weakRank: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  weakRankText: { fontSize: Typography.xs, fontWeight: Typography.bold },
  weakCategory: { fontSize: Typography.sm, fontWeight: Typography.semibold, color: Colors.textPrimary },
  weakDetail: { fontSize: Typography.xs, color: Colors.textMuted, marginTop: 2 },

  // Heatmap
  heatmapGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  heatCell: { width: 20, height: 20, borderRadius: 3 },
  heatLegend: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: Spacing.sm },
  heatLegendText: { fontSize: 10, color: Colors.textMuted },
});
