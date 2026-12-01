import { getLocales } from 'expo-localization';

// Add a language: put its code in LANGS and in Lang, give it a BCP 47 tag in LOCALE,
// then TypeScript points at every t() call that needs the new text.
export type Lang = 'en' | 'tr';
const LANGS: readonly Lang[] = ['en', 'tr'];

// Read once at launch: iOS restarts the app when the phone's language changes.
const first = getLocales()[0];
export const LANG: Lang = LANGS.find((l) => l === first?.languageCode) ?? 'en';

/** BCP 47 tag for the app's language: dates, numbers, case changes. */
export const LOCALE = ({ en: 'en-US', tr: 'tr-TR' } as const)[LANG];

/** The text in the phone's first language. Keeping every language at the call site means no key files to keep in sync. */
export const t = (text: Record<Lang, string>) => text[LANG];

/** Language-aware case changes: Turkish upper-cases "i" to "İ", not "I". */
export const upper = (s: string) => s.toLocaleUpperCase(LOCALE);
export const lower = (s: string) => s.toLocaleLowerCase(LOCALE);
