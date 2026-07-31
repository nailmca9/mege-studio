import { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { useFaqs } from '@/hooks/useContent';
import { useLanguage } from '@/i18n/LanguageContext';
import { Plus, Loader2 } from 'lucide-react';

export function FAQ() {
  const { lang, t } = useLanguage();
  const { data: faqs, loading } = useFaqs();
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="container-px">
        <SectionHeading
          eyebrow="faq.eyebrow"
          title="faq.title"
          subtitle="faq.subtitle"
        />

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-brand-blue" />
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {faqs.map((item, i) => {
              const isOpen = open === item.id;
              return (
                <Reveal key={item.id} delay={(i % 3) * 60}>
                  <div
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? 'border-brand-blue/30 bg-white shadow-card'
                        : 'border-slate-100 bg-white/60 hover:border-slate-200'
                    }`}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start"
                    >
                      <span className="text-base font-semibold text-brand-navy" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                        {lang === 'ar' ? item.question_ar : item.question_en}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen ? 'bg-brand-blue text-white rotate-45' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                          {lang === 'ar' ? item.answer_ar : item.answer_en}
                        </p>
                      </div>
                    </div>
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
