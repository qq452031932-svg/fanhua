/**
 * Global TypeScript declarations
 * This file augments next-intl with type safety for translations
 */

import { routing } from '@/i18n/routing';
import en from '@/i18n/locales/en';

declare module 'next-intl' {
  interface AppConfig {
    /**
     * Supported locales
     * Autocomplete for locale parameter
     */
    Locale: (typeof routing.locales)[number];

    /**
     * Message structure
     * Provides autocomplete and type checking for all translation keys
     * English is used as the source of truth
     */
    Messages: typeof en;
  }
}
