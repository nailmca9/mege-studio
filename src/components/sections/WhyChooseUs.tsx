import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { features } from '@/data/features';
import { useLanguage } from '@/i18n/LanguageContext';

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section id="why" className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-brand-snow" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-brand-blue/5 blur-3xl" />
      </div>

      <div className="container-px">
        <SectionHeading
          eyebrow="why.eyebrow"
          title="why.title"
          subtitle="why.subtitle"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.key} delay={(i % 3) * 80}>
                <div className="group relative h-full rounded-3xl border border-slate-100 bg-white/70 p-7 shadow-card backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-blue/20 hover:shadow-glass-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue transition-all duration-500 group-hover:bg-brand-blue group-hover:text-white group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-brand-navy">
                      {t(feature.titleKey)}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {t(feature.descKey)}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
