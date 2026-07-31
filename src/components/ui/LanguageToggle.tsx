import { Languages } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function LanguageToggle({ light = false }: { light?: boolean }) {
  const { lang, toggleLang } = useLanguage();
  return (
    <button
      onClick={toggleLang}
      aria-label="Toggle language"
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
        light
          ? 'text-white/80 hover:text-white hover:bg-white/10'
          : 'text-slate-600 hover:text-brand-blue hover:bg-brand-blue/10'
      }`}
    >
      <Languages className="h-4 w-4" />
      <span>{lang === 'en' ? 'ع' : 'EN'}</span>
    </button>
  );
}
