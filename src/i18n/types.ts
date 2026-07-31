export type Language = 'en' | 'ar';

export type TranslationKey = keyof typeof import('./translations').translations.en;
