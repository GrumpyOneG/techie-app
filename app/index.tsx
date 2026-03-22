/**
 * App Entry Point (Router)
 *
 * Redirects to onboarding if the user hasn't completed it,
 * otherwise redirects to the main tab navigator.
 */
import { Redirect } from 'expo-router';
import { useAppStore } from '../lib/store';

export default function Index() {
  const hasCompletedOnboarding = useAppStore((s) => s.hasCompletedOnboarding);

  if (!hasCompletedOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}
