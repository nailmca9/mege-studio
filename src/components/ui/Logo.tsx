import { useLanguage } from '@/i18n/LanguageContext';
import { useSettings } from '@/context/SettingsContext';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'light';
  showText?: boolean;
}

export function Logo({ className = '', variant = 'default', showText = true }: LogoProps) {
  const { lang } = useLanguage();
  const { settings } = useSettings();
  const textColor = variant === 'light' ? 'text-white' : 'text-brand-navy';

  return (
    <div className={`flex items-center gap-2.5 ${className}`} dir="ltr">
      {settings.logo_url ? (
        <img
          src={settings.logo_url}
          alt="MEGE Studio"
          className="h-9 w-auto shrink-0 rounded-lg object-contain"
        />
      ) : (
        <div className="relative h-9 w-9 shrink-0">
          <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2563EB" />
                <stop offset="1" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
            <rect x="4" y="4" width="56" height="56" rx="16" fill="#0F172A" />
            <path
              d="M20 22 L20 42 M20 22 L32 34 L20 42 M32 22 L32 42"
              stroke="url(#logo-grad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="44" cy="32" r="4" fill="#38BDF8" />
          </svg>
        </div>
      )}
      {showText && (
        <span className={`text-lg font-bold tracking-tight ${textColor}`}>
          MEGE <span className="font-medium opacity-70">Studio</span>
        </span>
      )}
      <span className="sr-only">
        {lang === 'ar' ? 'إم إي جي إي ستوديو' : 'MEGE Studio'}
      </span>
    </div>
  );
}
