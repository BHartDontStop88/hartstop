import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Switch,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { USER_PROFILE } from '@/constants/nursingData';

// ─── Profile Avatar ───────────────────────────
function ProfileAvatar() {
  const profile = USER_PROFILE;
  const { theme } = useTheme();
  return (
    <LinearGradient colors={[theme.primary, '#1A5BD1']} style={getStyles(theme).avatar}>
      <Text style={getStyles(theme).avatarText}>{profile.initials}</Text>
    </LinearGradient>
  );
}

// ─── Settings Row ─────────────────────────────
function SettingsRow({
  icon,
  label,
  subtitle,
  rightElement,
  onPress,
  danger,
}: {
  icon: string;
  label: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
  onPress?: () => void;
  danger?: boolean;
}) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  return (
    <Pressable
      style={({ pressed }) => [styles.settingsRow, pressed && onPress && { opacity: 0.7 }]}
      onPress={onPress}
      disabled={!onPress && !rightElement}
    >
      <View style={[styles.settingsIconBg, { backgroundColor: danger ? theme.dangerBg : theme.card }]}>
        <MaterialCommunityIcons name={icon as any} size={20} color={danger ? theme.danger : theme.textSecondary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.settingsLabel, danger && { color: theme.danger }]}>{label}</Text>
        {subtitle && <Text style={styles.settingsSubtitle}>{subtitle}</Text>}
      </View>
      {rightElement ?? (
        onPress ? <MaterialCommunityIcons name="chevron-right" size={20} color={theme.textMuted} /> : null
      )}
    </Pressable>
  );
}

// ─── Settings Section ─────────────────────────
function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>
        {children}
      </View>
    </View>
  );
}

// ─── Main Settings Screen ─────────────────────
export default function SettingsScreen() {
  const profile = USER_PROFILE;
  const { theme, isDark, toggleTheme } = useTheme();
  const styles = getStyles(theme);
  
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);

  const handleResetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'This will permanently delete all your question history, scores, and flashcard progress. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: () => Alert.alert('Reset Complete', 'Progress has been reset.') },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        {/* Profile Card */}
        <LinearGradient colors={theme.gradientPrimary} style={styles.profileCard}>
          <ProfileAvatar />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileEmail}>brandon@hartstop.com</Text>
            <View style={styles.examBadge}>
              <MaterialCommunityIcons name="calendar-star" size={14} color={theme.warning} />
              <Text style={styles.examBadgeText}>NCLEX: {profile.examDate} · {profile.daysUntilExam} days away</Text>
            </View>
          </View>
          <Pressable style={styles.editBtn}>
            <MaterialCommunityIcons name="pencil" size={18} color={theme.primary} />
          </Pressable>
        </LinearGradient>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          {[
            { label: 'Total Qs', value: profile.totalQuestionsAnswered, icon: 'help-circle-outline', color: theme.primary },
            { label: 'Avg Score', value: `${profile.averageScore}%`, icon: 'percent', color: theme.success },
            { label: 'Study Hrs', value: `${profile.totalStudyHours}h`, icon: 'clock-outline', color: theme.warning },
          ].map(s => (
            <View key={s.label} style={styles.quickStatItem}>
              <MaterialCommunityIcons name={s.icon as any} size={20} color={s.color} />
              <Text style={[styles.quickStatValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.quickStatLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Study Settings */}
        <SettingsSection title="Study Preferences">
          <SettingsRow
            icon="target"
            label="Daily Question Goal"
            subtitle={`${profile.dailyGoal} questions per day`}
            onPress={() => Alert.alert('Coming Soon', 'Goal adjustment will be available in the next update.')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="timer-outline"
            label="Question Timer"
            subtitle="90 seconds per question"
            onPress={() => {}}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="shuffle-variant"
            label="Randomize Questions"
            subtitle="Shuffle question order"
            rightElement={
              <Switch
                value={true}
                onValueChange={() => {}}
                trackColor={{ false: theme.border, true: theme.primary + '88' }}
                thumbColor={theme.primary}
              />
            }
          />
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection title="Notifications">
          <SettingsRow
            icon="bell-outline"
            label="Push Notifications"
            subtitle="Study reminders and updates"
            rightElement={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: theme.border, true: theme.primary + '88' }}
                thumbColor={notifications ? theme.primary : theme.textMuted}
              />
            }
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="alarm"
            label="Daily Study Reminder"
            subtitle="8:00 AM every day"
            rightElement={
              <Switch
                value={dailyReminder}
                onValueChange={setDailyReminder}
                trackColor={{ false: theme.border, true: theme.primary + '88' }}
                thumbColor={dailyReminder ? theme.primary : theme.textMuted}
              />
            }
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="volume-high"
            label="Sound Effects"
            subtitle="Correct/incorrect answer sounds"
            rightElement={
              <Switch
                value={soundEnabled}
                onValueChange={setSoundEnabled}
                trackColor={{ false: theme.border, true: theme.primary + '88' }}
                thumbColor={soundEnabled ? theme.primary : theme.textMuted}
              />
            }
          />
        </SettingsSection>

        {/* Appearance */}
        <SettingsSection title="Appearance">
          <SettingsRow
            icon="moon-waning-crescent"
            label="Dark Mode"
            subtitle={isDark ? "Dark theme active" : "Light theme active"}
            rightElement={
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: theme.border, true: theme.primary + '88' }}
                thumbColor={isDark ? theme.primary : theme.textMuted}
              />
            }
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="format-font"
            label="Text Size"
            subtitle="Medium"
            onPress={() => {}}
          />
        </SettingsSection>

        {/* Account */}
        <SettingsSection title="Account & Data">
          <SettingsRow
            icon="download-outline"
            label="Export Progress Report"
            subtitle="Download as PDF"
            onPress={() => Alert.alert('Export', 'Report export coming soon!')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="shield-lock-outline"
            label="Privacy Policy"
            onPress={() => {}}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="file-document-outline"
            label="Terms of Service"
            onPress={() => {}}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="headset"
            label="Contact Support"
            onPress={() => Alert.alert('Support', 'Email: support@hartstop.com')}
          />
        </SettingsSection>

        {/* Danger Zone */}
        <SettingsSection title="Danger Zone">
          <SettingsRow
            icon="restart"
            label="Reset All Progress"
            subtitle="Permanently delete all study data"
            onPress={handleResetProgress}
            danger
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="logout"
            label="Sign Out"
            danger
            onPress={() => Alert.alert('Sign Out', 'Are you sure?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Sign Out', style: 'destructive' },
            ])}
          />
        </SettingsSection>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>❤️ HartStop</Text>
          <Text style={styles.footerVersion}>Version 1.0.0 · Expo SDK 54</Text>
          <Text style={styles.footerTagline}>NCLEX Prep Made Simple · © 2026</Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (theme: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  scroll: { paddingBottom: 20 },

  header: { paddingHorizontal: Spacing.base, paddingTop: Spacing.md, paddingBottom: Spacing.sm },
  headerTitle: { fontSize: Typography['2xl'], fontWeight: Typography.extrabold, color: theme.textPrimary },

  profileCard: { marginHorizontal: Spacing.base, marginBottom: Spacing.md, borderRadius: Radius.xl, padding: Spacing.base, flexDirection: 'row', alignItems: 'center', gap: Spacing.md, borderWidth: 1, borderColor: theme.border, ...Shadow.md },
  avatar: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: Typography.xl, fontWeight: Typography.extrabold, color: '#fff' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: Typography.md, fontWeight: Typography.bold, color: theme.textPrimary },
  profileEmail: { fontSize: Typography.sm, color: theme.textSecondary, marginTop: 2 },
  examBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  examBadgeText: { fontSize: Typography.xs, color: theme.warning },
  editBtn: { padding: 8 },

  quickStats: { flexDirection: 'row', marginHorizontal: Spacing.base, marginBottom: Spacing.md, backgroundColor: theme.card, borderRadius: Radius.xl, padding: Spacing.md, borderWidth: 1, borderColor: theme.border },
  quickStatItem: { flex: 1, alignItems: 'center', gap: 4 },
  quickStatValue: { fontSize: Typography.lg, fontWeight: Typography.extrabold },
  quickStatLabel: { fontSize: 10, color: theme.textMuted },

  section: { marginBottom: Spacing.md },
  sectionTitle: { fontSize: Typography.xs, fontWeight: Typography.semibold, color: theme.textSecondary, textTransform: 'uppercase', letterSpacing: 0.8, marginHorizontal: Spacing.base, marginBottom: Spacing.sm },
  sectionCard: { marginHorizontal: Spacing.base, backgroundColor: theme.card, borderRadius: Radius.xl, borderWidth: 1, borderColor: theme.border, overflow: 'hidden' },

  settingsRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md },
  settingsIconBg: { width: 36, height: 36, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center' },
  settingsLabel: { fontSize: Typography.base, color: theme.textPrimary, fontWeight: Typography.medium },
  settingsSubtitle: { fontSize: Typography.xs, color: theme.textMuted, marginTop: 2 },
  divider: { height: 1, backgroundColor: theme.border, marginLeft: 52 },

  footer: { alignItems: 'center', paddingVertical: Spacing.xl, gap: 4 },
  footerLogo: { fontSize: Typography.lg, fontWeight: Typography.bold, color: theme.textSecondary },
  footerVersion: { fontSize: Typography.xs, color: theme.textMuted },
  footerTagline: { fontSize: Typography.xs, color: theme.textMuted },
});
