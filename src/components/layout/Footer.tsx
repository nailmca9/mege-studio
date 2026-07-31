import { Logo } from '@/components/ui/Logo';
import { useLanguage } from '@/i18n/LanguageContext';
import { useSettings } from '@/context/SettingsContext';
import { useServices } from '@/hooks/useContent';
import { Twitter, Linkedin, Instagram, Github, ArrowUpRight } from 'lucide-react';
import type { TranslationKey } from '@/i18n/types';

const quickLinks: { id: string; labelKey: TranslationKey }[] = [
  { id: 'services', labelKey: 'nav.services' },
  { id: 'portfolio', labelKey: 'nav.portfolio' },
  { id: 'process', labelKey: 'nav.process' },
  { id: 'pricing', labelKey: 'nav.pricing' },
  { id: 'testimonials', labelKey: 'nav.testimonials' },
  { id: 'faq', labelKey: 'nav.faq' },
  { id: 'contact', labelKey: 'nav.contact' },
];

export function Footer() {
  const { t, lang } = useLanguage();
  const { settings } = useSettings();
  const { data: services } = useServices();
  const year = new Date().getFullYear();

  const whatsapp = settings.whatsapp || '966500000000';
  const email = settings.email || 'hello@megestudio.com';

  const socials = [
    { icon: Twitter, label: 'Twitter', href: settings.social_twitter || '#' },
    { icon: Linkedin, label: 'LinkedIn', href: settings.social_linkedin || '#' },
    { icon: Instagram, label: 'Instagram', href: settings.social_instagram || '#' },
    { icon: Github, label: 'GitHub', href: settings.social_github || '#' },
  ];

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden bg-brand-navy text-slate-300">
      <div className="pointer-events-none absolute -top-px inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-blue/50 to-transparent" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[800px] -translate-x-1/2 rounded-full bg-brand-blue/10 blur-3xl" />

      <div className="container-px relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              {t('footer.tagline')}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                const href = s.href && s.href !== '#' ? s.href : undefined;
                return href ? (
                  <a
                    key={s.label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-300 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-blue hover:text-white hover:ring-brand-blue"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    key={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-500 ring-1 ring-white/10"
                    aria-label={`${s.label} (not configured)`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.quicklinks')}
            </h4>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-slate-400 transition-colors hover:text-brand-sky"
                  >
                    {t(link.labelKey)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.services')}
            </h4>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => scrollTo('services')}
                    className="text-start text-sm text-slate-400 transition-colors hover:text-brand-sky"
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  >
                    {lang === 'ar' ? s.title_ar : s.title_en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.contact')}
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-brand-sky"
                  dir="ltr"
                >
                  {email}
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-brand-sky"
                  dir="ltr"
                >
                  +{whatsapp}
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </a>
              </li>
              <li className="text-slate-400" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                {lang === 'ar' ? (settings.address_ar ?? t('contact.info.location.value')) : (settings.address_en ?? t('contact.info.location.value'))}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {year} MEGE Studio. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-5 text-xs text-slate-500">
            <a href="#" className="transition-colors hover:text-slate-300">{t('footer.privacy')}</a>
            <a href="#" className="transition-colors hover:text-slate-300">{t('footer.terms')}</a>
          </div>
        </div>
        <p className="mt-6 text-center text-[11px] text-slate-600 sm:text-start">
          {t('footer.built')}
        </p>
      </div>
    </footer>
  );
}
