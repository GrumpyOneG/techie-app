/**
 * Courses Screen
 *
 * Displays structured learning paths that combine multiple topics
 * into cohesive courses (e.g., "Telecommunications", "PC HW/SW").
 * Courses are groups of articles in a specific order for deeper learning.
 *
 * Currently shows placeholder courses — will be populated from Supabase.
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
import { useAppStore } from '../../lib/store';

/** Sample courses for development */
const SAMPLE_COURSES = [
  {
    id: 'course-1',
    nameEn: 'Telecommunications',
    nameCs: 'Telekomunikace',
    descEn: 'From 2G to 5G — understand how mobile networks evolved',
    descCs: 'Od 2G po 5G — pochopte, jak se mobilní sítě vyvíjely',
    icon: 'cellular-outline',
    color: '#EC4899',
    articleCount: 5,
  },
  {
    id: 'course-2',
    nameEn: 'PC Hardware & Software',
    nameCs: 'PC Hardware a Software',
    descEn: 'Everything you need to know about your computer',
    descCs: 'Vše, co potřebujete vědět o svém počítači',
    icon: 'desktop-outline',
    color: '#EF4444',
    articleCount: 8,
  },
  {
    id: 'course-3',
    nameEn: 'Smart Home Essentials',
    nameCs: 'Základy chytré domácnosti',
    descEn: 'Build your connected home — protocols, devices, and setup',
    descCs: 'Vybudujte si propojený domov — protokoly, zařízení a nastavení',
    icon: 'home-outline',
    color: '#84CC16',
    articleCount: 6,
  },
  {
    id: 'course-4',
    nameEn: 'AI & Machine Learning',
    nameCs: 'AI a strojové učení',
    descEn: 'From neural networks to practical applications',
    descCs: 'Od neuronových sítí po praktické aplikace',
    icon: 'bulb-outline',
    color: '#8B5CF6',
    articleCount: 7,
  },
];

export default function CoursesScreen() {
  const { t } = useTranslation();
  const language = useAppStore((s) => s.language);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>{t('courses.title')}</Text>
        <Text style={styles.subtitle}>{t('courses.subtitle')}</Text>

        {SAMPLE_COURSES.map((course) => (
          <TouchableOpacity
            key={course.id}
            style={styles.courseCard}
            activeOpacity={0.8}
          >
            <View style={[styles.iconCircle, { backgroundColor: course.color + '20' }]}>
              <Ionicons name={course.icon as any} size={28} color={course.color} />
            </View>
            <View style={styles.courseInfo}>
              <Text style={styles.courseName}>
                {language === 'cs' ? course.nameCs : course.nameEn}
              </Text>
              <Text style={styles.courseDesc} numberOfLines={2}>
                {language === 'cs' ? course.descCs : course.descEn}
              </Text>
              <Text style={styles.articleCount}>
                {course.articleCount} {t('courses.articles')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
          </TouchableOpacity>
        ))}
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
  courseCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseInfo: {
    flex: 1,
  },
  courseName: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: '700',
    marginBottom: 2,
  },
  courseDesc: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    lineHeight: 18,
    marginBottom: 4,
  },
  articleCount: {
    color: Colors.primary,
    fontSize: FontSize.xs,
    fontWeight: '600',
  },
});
