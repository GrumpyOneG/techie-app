/**
 * ArticleCard — Compact card displaying an article preview.
 *
 * Shows topic icon, title, first line of body, hashtags, and publish date.
 * Used in the main feed and explore screens. Tapping navigates to the
 * full article/topic detail view.
 */
import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';
import { Article, getTopicBySlug } from '../lib/data';
import { useAppStore } from '../lib/store';
import HashtagBadge from './HashtagBadge';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const router = useRouter();
  const language = useAppStore((s) => s.language);
  const topic = getTopicBySlug(article.topicSlug);

  const title = language === 'cs' ? article.titleCs : article.titleEn;
  const body = language === 'cs' ? article.bodyCs : article.bodyEn;
  const topicName = topic
    ? language === 'cs' ? topic.nameCs : topic.nameEn
    : article.topicSlug;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => router.push(`/topic/${article.id}`)}
    >
      {/* Topic badge */}
      <View style={styles.topRow}>
        <View style={[styles.topicBadge, { backgroundColor: topic?.color || Colors.primary }]}>
          {topic && (
            <Ionicons name={topic.icon as any} size={14} color="#FFFFFF" />
          )}
          <Text style={styles.topicName}>{topicName}</Text>
        </View>
        <Text style={styles.date}>{article.publishedAt}</Text>
      </View>

      {/* Title */}
      <Text style={styles.title} numberOfLines={2}>
        {title}
      </Text>

      {/* Body preview */}
      <Text style={styles.bodyPreview} numberOfLines={2}>
        {body}
      </Text>

      {/* Hashtags */}
      <View style={styles.hashtagRow}>
        {article.hashtags.slice(0, 3).map((tag) => (
          <HashtagBadge key={tag} tag={tag} />
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  topicBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    gap: 4,
  },
  topicName: {
    color: '#FFFFFF',
    fontSize: FontSize.xs,
    fontWeight: '600',
  },
  date: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: '700',
    marginBottom: Spacing.xs,
    lineHeight: 22,
  },
  bodyPreview: {
    color: Colors.textSecondary,
    fontSize: FontSize.md,
    lineHeight: 20,
    marginBottom: Spacing.sm,
  },
  hashtagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
});
