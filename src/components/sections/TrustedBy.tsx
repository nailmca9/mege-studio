import { useLanguage } from '@/i18n/LanguageContext';
import { trustedLogos } from '@/data/trusted';
import { Reveal } from '@/components/ui/Reveal';

export function TrustedBy() {
  const { lang, t } = useLanguage();
  const logos = [...trustedLogos, ...trustedLogos];

  return (
    <section className="border-y border-slate-100 bg-white py-12">
      <div className="container-px">
        <Reveal>
          <p className="text-center text-sm font-medium text-slate-400">
            {t('trusted.title')}
          </p>
        </Reveal>

        <div className="relative mt-8 overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee items-center gap-10">
            {logos.map((logo, i) => (
              <div
                key={`${logo.initials}-${i}`}
                className="flex shrink-0 items-center gap-2.5 opacity-50 transition-opacity duration-300 hover:opacity-90"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-brand-navy">
                  {logo.initials}
                </div>
                <span className="text-base font-semibold text-slate-500">
                  {lang === 'ar' ? logo.nameAr : logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
