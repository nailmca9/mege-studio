import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useSettings } from '@/context/SettingsContext';

export function WhatsAppButton() {
  const { t } = useLanguage();
  const { settings } = useSettings();
  const number = settings.whatsapp || '966500000000';
  const href = `https://wa.me/${number}?text=${encodeURIComponent(
    'Hello MEGE Studio, I would like to discuss a project.',
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('misc.chatOnWhatsApp')}
      className="group fixed bottom-6 ltr:left-6 rtl:right-6 z-40 flex items-center gap-0 overflow-hidden rounded-full bg-[#25D366] text-white shadow-glass-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-10px_rgba(37,211,102,0.6)]"
    >
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring opacity-60" />
        <MessageCircle className="relative h-6 w-6" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 group-hover:max-w-[140px] group-hover:px-2 group-hover:pr-5">
        {t('misc.chatOnWhatsApp')}
      </span>
    </a>
  );
}
