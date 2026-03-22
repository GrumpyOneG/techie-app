/**
 * Global App Store (Zustand)
 *
 * Manages:
 * - Language preference (en/cs)
 * - Selected topic slugs (user interests)
 * - Onboarding completion status
 * - Reading history (article IDs)
 *
 * Persisted to AsyncStorage so preferences survive app restarts.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from './i18n';

export type Language = 'en' | 'cs';

interface AppState {
  // Language
  language: Language;
  setLanguage: (lang: Language) => void;

  // Onboarding
  hasCompletedOnboarding: boolean;
  completeOnboarding: () => void;

  // Topic preferences (slugs like "iot", "ai", "lte")
  selectedTopics: string[];
  toggleTopic: (slug: string) => void;
  setTopics: (slugs: string[]) => void;

  // Reading history (article IDs)
  readArticles: string[];
  markAsRead: (articleId: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // --- Language ---
      language: 'en',
      setLanguage: (lang) => {
        i18n.changeLanguage(lang);
        set({ language: lang });
      },

      // --- Onboarding ---
      hasCompletedOnboarding: false,
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),

      // --- Topics ---
      selectedTopics: [],
      toggleTopic: (slug) => {
        const current = get().selectedTopics;
        const updated = current.includes(slug)
          ? current.filter((s) => s !== slug)
          : [...current, slug];
        set({ selectedTopics: updated });
      },
      setTopics: (slugs) => set({ selectedTopics: slugs }),

      // --- Reading History ---
      readArticles: [],
      markAsRead: (articleId) => {
        const current = get().readArticles;
        if (!current.includes(articleId)) {
          set({ readArticles: [...current, articleId] });
        }
      },
    }),
    {
      name: 'techie-app-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
