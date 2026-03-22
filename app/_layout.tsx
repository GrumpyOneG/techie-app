/**
 * Root Layout
 *
 * Entry point for Expo Router. Handles:
 * - i18n initialization
 * - Zustand store hydration
 * - Routing to onboarding or main tabs based on completion status
 */
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAppStore } from '../lib/store';
import { Colors } from '../constants/theme';
import '../lib/i18n'; // Initialize i18n on app load

export default function RootLayout() {
  const language = useAppStore((s) => s.language);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: 'fade',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
