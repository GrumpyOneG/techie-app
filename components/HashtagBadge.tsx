/**
 * HashtagBadge — Small pill displaying a hashtag keyword.
 *
 * Used in ArticleCard and topic detail views. Hashtags help users
 * understand unfamiliar terms — tapping could open a search in the future.
 */
import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';

interface HashtagBadgeProps {
  tag: string;
}

export default function HashtagBadge({ tag }: HashtagBadgeProps) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{tag}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: Colors.surfaceLight,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  text: {
    color: Colors.primary,
    fontSize: FontSize.xs,
    fontWeight: '500',
  },
});
