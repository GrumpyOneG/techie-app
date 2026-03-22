/**
 * Settings Screen
 *
 * Allows users to:
 * - Switch language (CZ/EN)
 * - View and manage selected topics
 * - See app version info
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
import { Colors, Spacing, FontSize, BorderRadius } from '../../constants/theme';
import { TOPICS } from '../../lib/data';
import { useAppStore } from '../../lib/store';
import LanguageSwitch from '../../components/LanguageSwitch';
import TopicChip from '../../components/TopicChip';

export default function SettingsScreen() {
  const { t } = useTranslation();
  const language = useAppStore((s) => s.language);
  const selectedTopics = useAppStore((s) => s.selectedTopics);
  const toggleTopic = useAppStore((s) => s.toggleTopic);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>{t('settings.title')}</Text>

        {/* Language section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t('settings.language')}</Text>
          <LanguageSwitch />
        </View>

        {/* My Topics section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t('settings.topics')}</Text>
        </View>
        <View style={styles.chipGrid}>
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
        </View>

        {/* About section */}
        <View style={[styles.section, { marginTop: Spacing.xl }]}>
          <Text style={styles.sectionLabel}>{t('settings.about')}</Text>
        </View>
        <View style={styles.aboutCard}>
          <View style={styles.aboutRow}>
            <Ionicons name="flash" size={20} color={Colors.primary} />
            <Text style={styles.aboutAppName}>Techie</Text>
          </View>
          <Text style={styles.aboutVersion}>
            {t('settings.version')}: 0.1.0
          </Text>
          <Text style={styles.aboutDesc}>
            Micro-learning app for technology enthusiasts
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.title,
    fontWeight: '800',
    marginBottom: Spacing.lg,
  },
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionLabel: {
    color: Colors.textPrimary,
    fontSize: FontSize.xl,
    fontWeight: '700',
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: -4,
  },
  aboutCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.xs,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  aboutAppName: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: '700',
  },
  aboutVersion: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
  },
  aboutDesc: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
  },
});
