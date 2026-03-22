/**
 * Explore Screen
 *
 * Lets users discover topics they didn't pick during onboarding.
 * Displays all topics in a grid with icons and accent colors.
 * Tapping a topic adds it to the user's interests and shows
 * related articles.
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
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius } from '../../constants/theme';
import { TOPICS, getArticlesForTopics } from '../../lib/data';
import { useAppStore } from '../../lib/store';
import ArticleCard from '../../components/ArticleCard';

export default function ExploreScreen() {
  const { t } = useTranslation();
  const language = useAppStore((s) => s.language);
  const selectedTopics = useAppStore((s) => s.selectedTopics);
  const toggleTopic = useAppStore((s) => s.toggleTopic);

  // Topics the user hasn't selected yet — these are the "new" discoveries
  const unselectedTopics = TOPICS.filter(
    (topic) => !selectedTopics.includes(topic.slug)
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.title}>{t('explore.title')}</Text>
        <Text style={styles.subtitle}>{t('explore.subtitle')}</Text>

        {/* New topics to explore */}
        {unselectedTopics.length > 0 && (
          <View style={styles.topicGrid}>
            {unselectedTopics.map((topic) => (
              <TouchableOpacity
                key={topic.slug}
                style={styles.topicTile}
                onPress={() => toggleTopic(topic.slug)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconCircle, { backgroundColor: topic.color + '20' }]}>
                  <Ionicons name={topic.icon as any} size={24} color={topic.color} />
                </View>
                <Text style={styles.topicLabel} numberOfLines={2}>
                  {language === 'cs' ? topic.nameCs : topic.nameEn}
                </Text>
                <Ionicons name="add-circle-outline" size={18} color={Colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* All topics section */}
        <Text style={[styles.sectionTitle, { marginTop: Spacing.xl }]}>
          {t('explore.allTopics')}
        </Text>
        <View style={styles.topicGrid}>
          {TOPICS.map((topic) => {
            const isSelected = selectedTopics.includes(topic.slug);
            return (
              <TouchableOpacity
                key={topic.slug}
                style={[
                  styles.topicTile,
                  isSelected && { borderColor: topic.color, borderWidth: 1.5 },
                ]}
                onPress={() => toggleTopic(topic.slug)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconCircle, { backgroundColor: topic.color + '20' }]}>
                  <Ionicons name={topic.icon as any} size={24} color={topic.color} />
                </View>
                <Text style={styles.topicLabel} numberOfLines={2}>
                  {language === 'cs' ? topic.nameCs : topic.nameEn}
                </Text>
                {isSelected ? (
                  <Ionicons name="checkmark-circle" size={18} color={Colors.primary} />
                ) : (
                  <Ionicons name="add-circle-outline" size={18} color={Colors.textMuted} />
                )}
              </TouchableOpacity>
            );
          })}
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
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.md,
    marginTop: 2,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.xxl,
    fontWeight: '800',
    marginBottom: Spacing.md,
  },
  topicGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  topicTile: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    width: '48%',
    flexGrow: 1,
    minWidth: 140,
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topicLabel: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
});
