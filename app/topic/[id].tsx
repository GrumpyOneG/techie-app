/**
 * Topic Detail / Article View Screen
 *
 * Displays a full article with:
 * - Topic icon and name
 * - Full article body text (~1500 chars)
 * - Hashtag keywords for key terms
 * - Link to Wikipedia / reliable source
 * - Related topics for continued exploration
 * - Navigation buttons (Home / Next random article)
 *
 * This is the core micro-learning experience of Techie.
 */
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius } from '../../constants/theme';
import { ARTICLES, getTopicBySlug, getRandomArticle, TOPICS } from '../../lib/data';
import { useAppStore } from '../../lib/store';
import { useTranslation } from 'react-i18next';
import HashtagBadge from '../../components/HashtagBadge';

export default function TopicDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const router = useRouter();
  const language = useAppStore((s) => s.language);
  const markAsRead = useAppStore((s) => s.markAsRead);

  // Find the article by ID
  const article = ARTICLES.find((a) => a.id === id);

  if (!article) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorState}>
          <Ionicons name="alert-circle-outline" size={48} color={Colors.textMuted} />
          <Text style={styles.errorText}>Article not found</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Mark as read when viewed
  React.useEffect(() => {
    markAsRead(article.id);
  }, [article.id]);

  const topic = getTopicBySlug(article.topicSlug);
  const title = language === 'cs' ? article.titleCs : article.titleEn;
  const body = language === 'cs' ? article.bodyCs : article.bodyEn;

  // Get related topics with their full data
  const relatedTopics = article.relatedTopicSlugs
    .map((slug) => getTopicBySlug(slug))
    .filter(Boolean);

  const handleOpenSource = () => {
    Linking.openURL(article.sourceUrl);
  };

  const handleRandomArticle = () => {
    const random = getRandomArticle();
    router.replace(`/topic/${random.id}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top navigation */}
      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => router.back()} style={styles.navButton}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleRandomArticle} style={styles.navButton}>
          <Ionicons name="shuffle-outline" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Topic badge */}
        {topic && (
          <View style={[styles.topicBadge, { backgroundColor: topic.color }]}>
            <Ionicons name={topic.icon as any} size={16} color="#FFFFFF" />
            <Text style={styles.topicBadgeText}>
              {language === 'cs' ? topic.nameCs : topic.nameEn}
            </Text>
          </View>
        )}

        {/* Title */}
        <Text style={styles.title}>{title}</Text>

        {/* Article body — the micro-learning content */}
        <Text style={styles.body}>{body}</Text>

        {/* Hashtags */}
        <View style={styles.hashtagSection}>
          {article.hashtags.map((tag) => (
            <HashtagBadge key={tag} tag={tag} />
          ))}
        </View>

        {/* Source link */}
        <TouchableOpacity
          style={styles.sourceCard}
          onPress={handleOpenSource}
          activeOpacity={0.7}
        >
          <View style={styles.sourceLeft}>
            <Ionicons name="link-outline" size={20} color={Colors.primary} />
            <View>
              <Text style={styles.sourceLabel}>{t('topic.clickForMore')}</Text>
              <Text style={styles.sourceUrl} numberOfLines={1}>
                {article.sourceName} — {article.sourceUrl}
              </Text>
            </View>
          </View>
          <Ionicons name="open-outline" size={18} color={Colors.textMuted} />
        </TouchableOpacity>

        {/* Related topics */}
        {relatedTopics.length > 0 && (
          <View style={styles.relatedSection}>
            <Text style={styles.relatedTitle}>{t('topic.similarTopics')}</Text>
            <View style={styles.relatedGrid}>
              {relatedTopics.map((rt) => {
                if (!rt) return null;
                // Find an article for this related topic
                const relatedArticle = ARTICLES.find((a) => a.topicSlug === rt.slug);
                return (
                  <TouchableOpacity
                    key={rt.slug}
                    style={styles.relatedCard}
                    activeOpacity={0.7}
                    onPress={() => {
                      if (relatedArticle) {
                        router.push(`/topic/${relatedArticle.id}`);
                      }
                    }}
                  >
                    <Ionicons name={rt.icon as any} size={24} color={rt.color} />
                    <Text style={styles.relatedName}>
                      {language === 'cs' ? rt.nameCs : rt.nameEn}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* Bottom navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.bottomButton}
            onPress={() => router.replace('/(tabs)')}
          >
            <Ionicons name="home-outline" size={20} color={Colors.textPrimary} />
            <Text style={styles.bottomButtonText}>{t('common.home')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.bottomButton, styles.bottomButtonPrimary]}
            onPress={handleRandomArticle}
          >
            <Ionicons name="shuffle-outline" size={20} color="#FFFFFF" />
            <Text style={styles.bottomButtonTextPrimary}>{t('topic.randomTopic')}</Text>
          </TouchableOpacity>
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
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  topicBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  topicBadgeText: {
    color: '#FFFFFF',
    fontSize: FontSize.sm,
    fontWeight: '700',
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.xxl + 4,
    fontWeight: '800',
    lineHeight: 34,
    marginBottom: Spacing.lg,
  },
  body: {
    color: Colors.textSecondary,
    fontSize: FontSize.lg,
    lineHeight: 26,
    marginBottom: Spacing.lg,
  },
  hashtagSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  sourceCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.lg,
  },
  sourceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  sourceLabel: {
    color: Colors.primary,
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  sourceUrl: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    marginTop: 1,
  },
  relatedSection: {
    marginBottom: Spacing.lg,
  },
  relatedTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.xl,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  relatedGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  relatedCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  relatedName: {
    color: Colors.textPrimary,
    fontSize: FontSize.sm,
    fontWeight: '600',
    textAlign: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  bottomButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  bottomButtonPrimary: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  bottomButtonText: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  bottomButtonTextPrimary: {
    color: '#FFFFFF',
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  errorState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  errorText: {
    color: Colors.textMuted,
    fontSize: FontSize.lg,
  },
  backBtn: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
  },
  backBtnText: {
    color: Colors.primary,
    fontWeight: '600',
  },
});
