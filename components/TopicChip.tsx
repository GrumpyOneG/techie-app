/**
 * TopicChip — Selectable topic badge used in onboarding and settings.
 *
 * Displays a topic icon + name. Toggles selected state on press.
 * Selected state uses the topic's accent color; unselected uses dark surface.
 */
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, BorderRadius } from '../constants/theme';

interface TopicChipProps {
  label: string;
  icon: string;
  color: string;
  selected: boolean;
  onPress: () => void;
}

export default function TopicChip({ label, icon, color, selected, onPress }: TopicChipProps) {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        selected && { backgroundColor: color, borderColor: color },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons
        name={icon as any}
        size={18}
        color={selected ? '#FFFFFF' : color}
        style={styles.icon}
      />
      <Text
        style={[
          styles.label,
          selected && styles.labelSelected,
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.chipDefault,
    borderWidth: 1.5,
    borderColor: Colors.border,
    margin: Spacing.xs,
  },
  icon: {
    marginRight: Spacing.sm,
  },
  label: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: '500',
  },
  labelSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
