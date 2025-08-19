import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

// 🇩🇪 GERMAN-ONLY CONFIGURATION - NO LANGUAGE SWITCHING
i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    // FORCE GERMAN ONLY - No fallback to English
    lng: 'de',
    fallbackLng: 'de',
    supportedLngs: ['de'],
    
    // Disable language detection - always German
    detection: {
      order: [], // Empty array disables all detection
      caches: [],
    },
    
    debug: process.env.NODE_ENV === 'development',
    
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    
    backend: {
      loadPath: '/locales/{{lng}}/translation.json',
    },
    
    react: {
      useSuspense: true,
    },
  });

// Force German language immediately on initialization  
i18n.changeLanguage('de');

export default i18n; 