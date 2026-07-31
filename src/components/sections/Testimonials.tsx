import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { useTestimonials } from '@/hooks/useContent';
import { useLanguage } from '@/i18n/LanguageContext';
import { Star, Quote, Loader2 } from 'lucide-react';

const AVATAR_GRADIENTS = [
  'from-brand-blue to-brand-deep',
  'from-brand-sky to-brand-blue',
  'from-brand-deep to-brand-navy',
  'from-brand-blue to-brand-sky',
  'from-brand-navy to-brand-deep',
  'from-brand-sky to-brand-deep',
];

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Testimonials() {
  const { lang, t } = useLanguage();
  const { data: testimonials, loading } = useTestimonials();

  return (
    <section id="testimonials" className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-brand-snow to-white" />
      </div>

      <div className="container-px">
        <SectionHeading
          eyebrow="testimonials.eyebrow"
          title="testimonials.title"
          subtitle="testimonials.subtitle"
        />

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-brand-blue" />
          </div>
        ) : (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((tm, i) => (
              <Reveal key={tm.id} delay={(i % 3) * 80}>
                <figure className="group relative h-full rounded-3xl border border-slate-100 bg-white p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glass-lg">
                  <Quote className="absolute right-6 top-6 h-9 w-9 text-brand-blue/10 transition-colors duration-500 group-hover:text-brand-blue/20" />

                  <div className="flex gap-1">
                    {Array.from({ length: tm.star_rating }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                    "{lang === 'ar' ? tm.review_text_ar : tm.review_text_en}"
                  </blockquote>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                    {tm.avatar_url ? (
                      <img
                        src={tm.avatar_url}
                        alt={tm.client_name}
                        className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-slate-100"
                      />
                    ) : (
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]} text-sm font-bold text-white`}>
                        {initials(tm.client_name)}
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-bold text-brand-navy" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                        {lang === 'ar' ? tm.client_name_ar : tm.client_name}
                      </div>
                      <div className="text-xs text-slate-500" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                        {lang === 'ar' ? tm.role_ar : tm.role} · {tm.company}
                      </div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
