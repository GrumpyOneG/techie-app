/**
 * Techie Design System
 *
 * Central theme configuration for the entire app.
 * Dark-mode-first design inspired by the original Techie mockups.
 */

export const Colors = {
  // Core backgrounds
  background: '#0A0A0F',
  surface: '#1A1A2E',
  surfaceLight: '#2A2A3E',

  // Primary palette — teal/cyan gradient
  primary: '#00C9A7',
  primaryLight: '#00B4D8',
  accent: '#4361EE',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',

  // UI elements
  border: '#2A2A3E',
  chipDefault: '#2A2A3E',
  chipSelected: '#00C9A7',
  chipSelectedText: '#0A0A0F',

  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',

  // Gradient endpoints (for LinearGradient usage)
  gradientStart: '#00C9A7',
  gradientEnd: '#00B4D8',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const FontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 20,
  xxl: 24,
  title: 32,
  hero: 40,
} as const;

export const BorderRadius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;
