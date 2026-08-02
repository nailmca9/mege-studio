import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { useLanguage } from '@/i18n/LanguageContext';
import { useScrolledPast, useActiveSection } from '@/hooks/useReveal';
import type { TranslationKey } from '@/i18n/types';

const NAV_ITEMS: { id: string; labelKey: TranslationKey }[] = [
  { id: 'services', labelKey: 'nav.services' },
  { id: 'why', labelKey: 'nav.why' },
  { id: 'portfolio', labelKey: 'nav.portfolio' },
  { id: 'process', labelKey: 'nav.process' },
  { id: 'pricing', labelKey: 'nav.pricing' },
  { id: 'testimonials', labelKey: 'nav.testimonials' },
  { id: 'faq', labelKey: 'nav.faq' },
];

export function Navbar() {
  const { t } = useLanguage();
  const scrolled = useScrolledPast(20);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(NAV_ITEMS.map((n) => n.id));

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Centered logo bar */}
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200/70 shadow-[0_4px_30px_-12px_rgba(15,23,42,0.12)]'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-px flex lg:grid lg:grid-cols-[1fr_auto_1fr] h-16 items-center lg:h-20">
          {/* Left: desktop nav */}
          <div className="hidden lg:flex flex-1 items-center gap-1">
            {NAV_ITEMS.slice(0, 4).map((item) => (
              <NavLink
                key={item.id}
                label={t(item.labelKey)}
                active={activeSection === item.id}
                onClick={() => handleNavClick(item.id)}
              />
            ))}
          </div>

          {/* Center: logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hidden lg:block justify-self-center"
            aria-label="MEGE Studio home"
          >
            <Logo />
          </button>

          {/* Right: nav + actions */}
          <div className="hidden lg:flex flex-1 items-center justify-end gap-1">
            {NAV_ITEMS.slice(4).map((item) => (
              <NavLink
                key={item.id}
                label={t(item.labelKey)}
                active={activeSection === item.id}
                onClick={() => handleNavClick(item.id)}
              />
            ))}
            <LanguageToggle />
            <div className="ml-2">
              <Button
                size="md"
                icon={<ArrowRight className="h-4 w-4" />}
                iconPosition="right"
                onClick={() => handleNavClick('contact')}
              >
                {t('nav.cta')}
              </Button>
            </div>
          </div>

          {/* Mobile: logo left, actions right */}
          <div className="flex lg:hidden flex-1 items-center justify-between">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="MEGE Studio home"
              className="lg:hidden"
            >
              <Logo />
            </button>
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-slate-200 shadow-card text-brand-navy"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 z-40 overflow-y-auto bg-brand-snow">
          <div className="container-px py-8">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-2xl px-5 py-4 text-lg font-semibold transition-colors ${
                    activeSection === item.id
                      ? 'bg-brand-blue/10 text-brand-blue'
                      : 'text-brand-navy hover:bg-slate-100'
                  }`}
                >
                  {t(item.labelKey)}
                  <ArrowRight className="h-5 w-5 opacity-40" />
                </button>
              ))}
            </div>
            <div className="mt-6">
              <Button
                className="w-full"
                size="lg"
                icon={<ArrowRight className="h-5 w-5" />}
                iconPosition="right"
                onClick={() => handleNavClick('contact')}
              >
                {t('nav.cta')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
        active ? 'text-brand-blue' : 'text-slate-600 hover:text-brand-navy'
      }`}
    >
      {label}
      <span
        className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-sky transition-all duration-300 ${
          active ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}
      />
    </button>
  );
}
