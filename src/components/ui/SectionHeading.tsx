import { Reveal } from './Reveal';
import { useLanguage } from '@/i18n/LanguageContext';
import type { TranslationKey } from '@/i18n/types';

interface SectionHeadingProps {
  eyebrow: TranslationKey;
  title: TranslationKey;
  subtitle?: TranslationKey;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const { t } = useLanguage();
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-start';

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <Reveal>
        <span
          className={`section-eyebrow ${
            light ? 'bg-white/10 text-brand-sky' : ''
          }`}
        >
          {t(eyebrow)}
        </span>
      </Reveal>
      <Reveal delay={80}>
        <h2
          className={`mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] ${
            light ? 'text-white' : 'text-brand-navy'
          }`}
        >
          {t(title)}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={160}>
          <p
            className={`mt-4 text-base sm:text-lg leading-relaxed ${
              light ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {t(subtitle)}
          </p>
        </Reveal>
      )}
    </div>
  );
}
