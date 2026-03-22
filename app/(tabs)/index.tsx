/**
 * Main Feed Screen — "For You"
 *
 * Personalized feed based on user's selected topics.
 * Sections:
 * - "For You" — articles matching selected interests, sorted by date
 * - "News" — placeholder for future RSS feed integration
 *
 * Each article is rendered as an ArticleCard component.
 * A "Random Topic" button allows quick discovery of new content.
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
import { getArticlesForTopics, getRandomArticle, ARTICLES } from '../../lib/data';
import { useAppStore } from '../../lib/store';
import ArticleCard from '../../components/ArticleCard';

export default function FeedScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const selectedTopics = useAppStore((s) => s.selectedTopics);

  // Get articles matching user interests, or show all if none selected
  const articles = selectedTopics.length > 0
    ? getArticlesForTopics(selectedTopics)
    : ARTICLES;

  const handleRandomTopic = () => {
    const randomArticle = getRandomArticle();
    router.push(`/topic/${randomArticle.id}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Ionicons name="flash" size={24} color={Colors.primary} />
          <Text style={styles.logoText}>Techie</Text>
        </View>
        <TouchableOpacity
          style={styles.randomButton}
          onPress={handleRandomTopic}
          activeOpacity={0.7}
        >
          <Ionicons name="shuffle-outline" size={20} color={Colors.primary} />
          <Text style={styles.randomText}>{t('topic.randomTopic')}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* For You Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('feed.forYou')}</Text>
          <Text style={styles.sectionSubtitle}>{t('feed.basedOnInterests')}</Text>
        </View>

        {articles.length > 0 ? (
          articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="telescope-outline" size={48} color={Colors.textMuted} />
            <Text style={styles.emptyText}>{t('feed.noArticles')}</Text>
          </View>
        )}

        {/* News Section — placeholder for RSS integration */}
        <View style={[styles.sectionHeader, { marginTop: Spacing.lg }]}>
          <Text style={styles.sectionTitle}>{t('feed.news')}</Text>
          <Text style={styles.sectionSubtitle}>{t('feed.latestNews')}</Text>
        </View>

        <View style={styles.newsPlaceholder}>
          <Ionicons name="newspaper-outline" size={32} color={Colors.textMuted} />
          <Text style={styles.newsPlaceholderText}>
            RSS feed integration coming soon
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
  randomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  randomText: {
    color: Colors.primary,
    fontSize: FontSize.sm,
    fontWeight: '600',
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  sectionHeader: {
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.xxl,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.md,
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
    gap: Spacing.md,
  },
  emptyText: {
    color: Colors.textMuted,
    fontSize: FontSize.md,
    textAlign: 'center',
  },
  newsPlaceholder: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  newsPlaceholderText: {
    color: Colors.textMuted,
    fontSize: FontSize.md,
  },
});
