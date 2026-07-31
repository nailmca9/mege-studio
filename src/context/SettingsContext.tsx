import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { queries } from '@/lib/queries';
import type { SiteSettingsRow } from '@/lib/db-types';

const FALLBACK: SiteSettingsRow = {
  id: 1,
  logo_url: null,
  phone: '+966 50 000 0000',
  whatsapp: '966500000000',
  email: 'hello@megestudio.com',
  address_en: 'Riyadh, Saudi Arabia',
  address_ar: 'الرياض، المملكة العربية السعودية',
  google_maps_embed: 'https://www.google.com/maps?q=Riyadh,Saudi%20Arabia&output=embed',
  working_hours_en: 'Sun – Thu, 9 AM – 6 PM',
  working_hours_ar: 'الأحد – الخميس، ٩ ص – ٦ م',
  social_twitter: '#',
  social_linkedin: '#',
  social_instagram: '#',
  social_github: '#',
  updated_at: new Date().toISOString(),
};

interface SettingsContextValue {
  settings: SiteSettingsRow;
  loading: boolean;
  refresh: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettingsRow>(FALLBACK);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await queries.getSettings();
      if (data) setSettings(data);
    } catch {
      // keep fallback on error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <SettingsContext.Provider value={{ settings, loading, refresh }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
