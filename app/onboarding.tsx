/**
 * Onboarding Screen
 *
 * First screen shown to new users. Features:
 * - Language switch (CZ/EN) at top-right
 * - App logo and welcome text
 * - Scrollable grid of topic chips for interest selection
 * - "Done" button that saves preferences and navigates to main feed
 *
 * Design: Dark background, topic chips in a flex-wrap grid,
 * each chip shows topic icon + name with the topic's accent color when selected.
 */
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';
import { TOPICS } from '../lib/data';
import { useAppStore } from '../lib/store';
import TopicChip from '../components/TopicChip';
import LanguageSwitch from '../components/LanguageSwitch';

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const language = useAppStore((s) => s.language);
  const selectedTopics = useAppStore((s) => s.selectedTopics);
  const toggleTopic = useAppStore((s) => s.toggleTopic);
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);

  const handleDone = () => {
    completeOnboarding();
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with language switch */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Ionicons name="flash" size={28} color={Colors.primary} />
          <Text style={styles.logoText}>Techie</Text>
        </View>
        <LanguageSwitch />
      </View>

      {/* Welcome text */}
      <View style={styles.welcomeSection}>
        <Text style={styles.title}>{t('onboarding.title')}</Text>
        <Text style={styles.subtitle}>{t('onboarding.subtitle')}</Text>
        <Text style={styles.description}>{t('onboarding.description')}</Text>
      </View>

      {/* Topic chips grid */}
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.chipGrid}
        showsVerticalScrollIndicator={false}
      >
        {TOPICS.map((topic) => (
          <TopicChip
            key={topic.slug}
            label={language === 'cs' ? topic.nameCs : topic.nameEn}
            icon={topic.icon}
            color={topic.color}
            selected={selectedTopics.includes(topic.slug)}
            onPress={() => toggleTopic(topic.slug)}
          />
        ))}
      </ScrollView>

      {/* Done button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={[
            styles.doneButton,
            selectedTopics.length === 0 && styles.doneButtonDisabled,
          ]}
          onPress={handleDone}
          activeOpacity={0.8}
          disabled={selectedTopics.length === 0}
        >
          <Text style={styles.doneButtonText}>
            {t('onboarding.done')} {selectedTopics.length > 0 ? `(${selectedTopics.length})` : ''}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleDone} style={styles.skipButton}>
          <Text style={styles.skipText}>{t('onboarding.skip')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  logoText: {
    color: Colors.textPrimary,
    fontSize: FontSize.xl,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  welcomeSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.title,
    fontWeight: '800',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    color: Colors.primary,
    fontSize: FontSize.xl,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: FontSize.md,
    lineHeight: 20,
  },
  scrollArea: {
    flex: 1,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg - Spacing.xs,
    paddingBottom: Spacing.lg,
  },
  bottomSection: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  doneButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  doneButtonDisabled: {
    backgroundColor: Colors.surfaceLight,
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: FontSize.lg,
    fontWeight: '700',
  },
  skipButton: {
    alignItems: 'center',
    paddingTop: Spacing.md,
  },
  skipText: {
    color: Colors.textMuted,
    fontSize: FontSize.md,
  },
});
