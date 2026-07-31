import { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { usePricing } from '@/hooks/useContent';
import { useLanguage } from '@/i18n/LanguageContext';
import { Check, ArrowRight, Sparkles, Loader2 } from 'lucide-react';

export function Pricing() {
  const { t, lang } = useLanguage();
  const { data: plans, loading } = usePricing();
  const [yearly, setYearly] = useState(false);

  const scrollToContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="pricing" className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-snow to-white" />
        <div className="absolute left-1/2 top-20 h-80 w-[600px] -translate-x-1/2 rounded-full bg-radial-fade blur-2xl" />
      </div>

      <div className="container-px">
        <SectionHeading
          eyebrow="pricing.eyebrow"
          title="pricing.title"
          subtitle="pricing.subtitle"
        />

        <Reveal delay={120}>
          <div className="mt-10 flex items-center justify-center gap-3">
            <span className={`text-sm font-semibold transition-colors ${!yearly ? 'text-brand-navy' : 'text-slate-400'}`}>
              {t('pricing.monthly')}
            </span>
            <button
              onClick={() => setYearly((v) => !v)}
              role="switch"
              aria-checked={yearly}
              aria-label="Toggle yearly billing"
              className="relative h-7 w-12 rounded-full bg-slate-200 transition-colors duration-300 data-[on=true]:bg-brand-blue"
              data-on={yearly}
            >
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${yearly ? 'left-6' : 'left-1'}`} />
            </button>
            <span className={`text-sm font-semibold transition-colors ${yearly ? 'text-brand-navy' : 'text-slate-400'}`}>
              {t('pricing.yearly')}
            </span>
            <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-bold text-green-600">
              {t('pricing.yearly.badge')}
            </span>
          </div>
        </Reveal>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-brand-blue" />
          </div>
        ) : (
          <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
            {plans.map((plan, i) => {
              const price = yearly ? plan.price_yearly : plan.price_monthly;
              const isPopular = plan.featured;
              const features = lang === 'ar' ? plan.features_ar : plan.features_en;
              return (
                <Reveal key={plan.id} delay={i * 100}>
                  <div
                    className={`relative flex h-full flex-col rounded-3xl p-8 transition-all duration-500 ${
                      isPopular
                        ? 'bg-brand-navy text-white shadow-glass-lg ring-1 ring-brand-blue/30 lg:-translate-y-4 lg:scale-[1.02]'
                        : 'bg-white text-brand-navy shadow-card ring-1 ring-slate-100 hover:-translate-y-1 hover:shadow-glass-lg'
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-sky px-4 py-1.5 text-xs font-bold text-white shadow-glow">
                          <Sparkles className="h-3.5 w-3.5" />
                          {t('pricing.popular')}
                        </span>
                      </div>
                    )}

                    <h3 className="text-lg font-bold" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                      {lang === 'ar' ? plan.name_ar : plan.name_en}
                    </h3>
                    <p className={`mt-2 text-sm leading-relaxed ${isPopular ? 'text-slate-300' : 'text-slate-500'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                      {lang === 'ar' ? plan.tagline_ar : plan.tagline_en}
                    </p>

                    <div className="mt-6 flex items-end gap-1">
                      {price === null ? (
                        <span className="text-4xl font-bold">{t('pricing.feature.custom')}</span>
                      ) : (
                        <>
                          <span className="text-4xl font-bold">${price.toLocaleString()}</span>
                          <span className="mb-1.5 text-sm text-slate-400">
                            /{yearly ? 'yr' : 'mo'}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="mt-6">
                      <Button
                        variant={isPopular ? 'white' : 'primary'}
                        size="md"
                        className="w-full"
                        icon={<ArrowRight className="h-4 w-4" />}
                        iconPosition="right"
                        onClick={scrollToContact}
                      >
                        {lang === 'ar' ? plan.cta_ar : plan.cta_en}
                      </Button>
                    </div>

                    <ul className="mt-7 space-y-3.5">
                      {features.map((f, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm">
                          <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${isPopular ? 'bg-brand-sky/20 text-brand-sky' : 'bg-green-50 text-green-600'}`}>
                            <Check className="h-3 w-3" />
                          </span>
                          <span className={isPopular ? 'text-slate-200' : 'text-slate-600'} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                            {f}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
