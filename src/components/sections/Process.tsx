import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { processSteps } from '@/data/process';
import { useLanguage } from '@/i18n/LanguageContext';

export function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-24 lg:py-32">
      <div className="container-px">
        <SectionHeading
          eyebrow="process.eyebrow"
          title="process.title"
          subtitle="process.subtitle"
        />

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute inset-x-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.key} delay={i * 90}>
                  <div className="group relative text-center lg:text-start">
                    <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-card ring-1 ring-slate-100 transition-all duration-500 group-hover:ring-brand-blue/30 group-hover:shadow-glow lg:mx-0">
                      <Icon className="h-6 w-6 text-brand-blue transition-transform duration-500 group-hover:scale-110" />
                      <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-navy text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-brand-navy">
                      {t(step.titleKey)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {t(step.descKey)}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
