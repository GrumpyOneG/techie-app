/**
 * LanguageSwitch — Toggle between Czech and English.
 *
 * Displays "CZ / EN" with the active language highlighted.
 * Used in onboarding header and settings screen.
 */
import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';
import { useAppStore, Language } from '../lib/store';

export default function LanguageSwitch() {
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);

  const toggle = () => {
    setLanguage(language === 'en' ? 'cs' : 'en');
  };

  return (
    <TouchableOpacity style={styles.container} onPress={toggle} activeOpacity={0.7}>
      <Text style={[styles.lang, language === 'cs' && styles.active]}>CZ</Text>
      <Text style={styles.separator}>/</Text>
      <Text style={[styles.lang, language === 'en' && styles.active]}>EN</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  lang: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
    fontWeight: '600',
  },
  active: {
    color: Colors.primary,
  },
  separator: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
    marginHorizontal: 4,
  },
});
