import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { useServices } from '@/hooks/useContent';
import { useLanguage } from '@/i18n/LanguageContext';
import { getIcon } from '@/lib/iconRegistry';
import { ArrowRight, Loader2 } from 'lucide-react';

const ACCENTS = [
  'from-brand-blue to-brand-sky',
  'from-brand-deep to-brand-blue',
  'from-brand-sky to-brand-blue',
  'from-brand-blue to-brand-deep',
  'from-brand-deep to-brand-sky',
  'from-brand-sky to-brand-deep',
  'from-brand-blue to-brand-sky',
  'from-brand-deep to-brand-blue',
  'from-brand-sky to-brand-deep',
];

export function Services() {
  const { t } = useLanguage();
  const { lang } = useLanguage();
  const { data: services, loading } = useServices();

  const scrollToContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="container-px">
        <SectionHeading
          eyebrow="services.eyebrow"
          title="services.title"
          subtitle="services.subtitle"
        />

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-brand-blue" />
          </div>
        ) : (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = getIcon(service.icon);
              const accent = ACCENTS[i % ACCENTS.length];
              return (
                <Reveal key={service.id} delay={(i % 3) * 80}>
                  <button
                    onClick={scrollToContact}
                    className="group relative h-full w-full overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 text-start shadow-card card-hover"
                  >
                    <div
                      className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
                    />

                    <div
                      className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="relative mt-5 text-lg font-bold text-brand-navy" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                      {lang === 'ar' ? service.title_ar : service.title_en}
                    </h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-slate-600" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                      {lang === 'ar' ? service.description_ar : service.description_en}
                    </p>

                    <div className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <span>{t('nav.cta')}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
