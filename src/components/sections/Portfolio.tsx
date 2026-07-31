import { useState, useMemo } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import { usePortfolio } from '@/hooks/useContent';
import { useLanguage } from '@/i18n/LanguageContext';
import type { PortfolioCategory } from '@/lib/db-types';

const CATEGORY_LABEL_KEYS: Record<PortfolioCategory, 'portfolio.category.healthcare' | 'portfolio.category.clinics' | 'portfolio.category.corporate' | 'portfolio.category.restaurants' | 'portfolio.category.landing'> = {
  healthcare: 'portfolio.category.healthcare',
  clinics: 'portfolio.category.clinics',
  corporate: 'portfolio.category.corporate',
  restaurants: 'portfolio.category.restaurants',
  landing: 'portfolio.category.landing',
};

const CATEGORY_GRADIENTS: Record<PortfolioCategory, string> = {
  healthcare: 'from-brand-blue via-brand-deep to-brand-navy',
  clinics: 'from-brand-sky via-brand-blue to-brand-deep',
  corporate: 'from-brand-deep via-brand-navy to-brand-blue',
  restaurants: 'from-brand-blue via-brand-sky to-brand-deep',
  landing: 'from-brand-navy via-brand-blue to-brand-sky',
};

const CATEGORY_EMOJI: Record<PortfolioCategory, string> = {
  healthcare: '🩺',
  clinics: '🦷',
  corporate: '🏢',
  restaurants: '🍽️',
  landing: '🚀',
};

export function Portfolio() {
  const { lang, t } = useLanguage();
  const { data: projects, loading } = usePortfolio();
  const [active, setActive] = useState<PortfolioCategory | 'all'>('all');

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [projects, active],
  );

  const categories: (PortfolioCategory | 'all')[] = ['all', 'healthcare', 'clinics', 'corporate', 'restaurants', 'landing'];

  return (
    <section id="portfolio" className="py-24 lg:py-32">
      <div className="container-px">
        <SectionHeading
          eyebrow="portfolio.eyebrow"
          title="portfolio.title"
          subtitle="portfolio.subtitle"
        />

        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  active === cat
                    ? 'bg-brand-navy text-white shadow-card'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-blue/40 hover:text-brand-blue'
                }`}
              >
                {cat === 'all' ? t('portfolio.category.all') : t(CATEGORY_LABEL_KEYS[cat])}
              </button>
            ))}
          </div>
        </Reveal>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-brand-blue" />
          </div>
        ) : (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => {
              const gradient = CATEGORY_GRADIENTS[item.category];
              const emoji = CATEGORY_EMOJI[item.category];
              return (
                <Reveal key={item.id} delay={(i % 3) * 80}>
                  <a
                    href={item.project_url || undefined}
                    target={item.project_url ? '_blank' : undefined}
                    rel={item.project_url ? 'noopener noreferrer' : undefined}
                    className="group relative flex aspect-[4/5] overflow-hidden rounded-3xl shadow-card cursor-pointer"
                  >
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={lang === 'ar' ? item.title_ar : item.title_en}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    ) : (
                      <>
                        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-transform duration-700 ease-out group-hover:scale-110`} />
                        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20 mix-blend-overlay" />
                        <div className="absolute right-4 top-4 text-5xl opacity-90 drop-shadow-lg transition-transform duration-700 group-hover:scale-125 group-hover:rotate-6">
                          {emoji}
                        </div>
                      </>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <div className="rounded-2xl bg-white/95 p-5 backdrop-blur-md shadow-glass-lg transition-all duration-500 group-hover:bg-white group-hover:-translate-y-1">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="inline-block rounded-full bg-brand-blue/10 px-2.5 py-1 text-[11px] font-semibold text-brand-blue">
                              {lang === 'ar' ? item.description_ar : item.description_en}
                            </span>
                            <h3 className="mt-2 text-lg font-bold text-brand-navy" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                              {lang === 'ar' ? item.title_ar : item.title_en}
                            </h3>
                          </div>
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-navy text-white transition-all duration-500 group-hover:bg-brand-blue group-hover:rotate-45">
                            <ArrowUpRight className="h-4 w-4 rtl:rotate-180" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
