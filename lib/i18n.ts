/**
 * i18n Configuration
 *
 * Supports Czech (cs) and English (en) languages.
 * Default language is English; user can switch via settings or onboarding.
 * Language preference is persisted in Zustand store (AsyncStorage-backed).
 */
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import cs from '../locales/cs.json';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    cs: { translation: cs },
  },
  lng: 'en', // Default language; overridden by store on app load
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // React already handles XSS
  },
  compatibilityJSON: 'v4',
});

export default i18n;
