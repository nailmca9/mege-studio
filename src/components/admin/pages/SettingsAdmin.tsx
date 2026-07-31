import { useState, useEffect } from 'react';
import { Save, Loader2, Globe, Phone, MapPin, Share2, Clock } from 'lucide-react';
import { useToast } from '@/components/admin/Toast';
import { queries } from '@/lib/queries';
import { useSettings } from '@/context/SettingsContext';
import type { SiteSettingsInput } from '@/lib/db-types';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { TextField, TextAreaField } from '@/components/admin/Fields';
import { AdminButton } from '@/components/admin/AdminButton';

export function SettingsAdmin() {
  const { settings, refresh } = useSettings();
  const { notify } = useToast();
  const [form, setForm] = useState<SiteSettingsInput>({
    logo_url: null,
    phone: '',
    whatsapp: '',
    email: '',
    address_en: '',
    address_ar: '',
    google_maps_embed: '',
    working_hours_en: '',
    working_hours_ar: '',
    social_twitter: '',
    social_linkedin: '',
    social_instagram: '',
    social_github: '',
  });
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded && settings.id) {
      setForm({
        logo_url: settings.logo_url,
        phone: settings.phone ?? '',
        whatsapp: settings.whatsapp ?? '',
        email: settings.email ?? '',
        address_en: settings.address_en ?? '',
        address_ar: settings.address_ar ?? '',
        google_maps_embed: settings.google_maps_embed ?? '',
        working_hours_en: settings.working_hours_en ?? '',
        working_hours_ar: settings.working_hours_ar ?? '',
        social_twitter: settings.social_twitter ?? '',
        social_linkedin: settings.social_linkedin ?? '',
        social_instagram: settings.social_instagram ?? '',
        social_github: settings.social_github ?? '',
      });
      setLoaded(true);
    }
  }, [settings, loaded]);

  const set = <K extends keyof SiteSettingsInput>(key: K, value: SiteSettingsInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const save = async () => {
    setSaving(true);
    try {
      await queries.upsertSettings(form);
      notify('success', 'Settings saved');
      refresh();
    } catch (e) {
      notify('error', e instanceof Error ? e.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-brand-navy">Site Settings</h1>
      <p className="mt-1 text-sm text-slate-500">
        Manage your logo, contact details and social links shown across the website.
      </p>

      <div className="mt-6 space-y-6">
        {/* Logo */}
        <SettingsCard icon={<Globe className="h-5 w-5" />} title="Logo">
          <ImageUpload
            label="Website Logo"
            value={form.logo_url}
            onChange={(url) => set('logo_url', url)}
            folder="logo"
            aspect="wide"
          />
          <p className="mt-2 text-xs text-slate-400">
            Upload your logo. It will replace the default logo in the navbar and footer.
          </p>
        </SettingsCard>

        {/* Contact */}
        <SettingsCard icon={<Phone className="h-5 w-5" />} title="Contact Details">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Phone"
              value={form.phone}
              onChange={(v) => set('phone', v)}
              dir="ltr"
              placeholder="+966 5X XXX XXXX"
            />
            <TextField
              label="WhatsApp (digits only, with country code)"
              value={form.whatsapp}
              onChange={(v) => set('whatsapp', v)}
              dir="ltr"
              placeholder="966500000000"
            />
            <TextField
              label="Email"
              value={form.email}
              onChange={(v) => set('email', v)}
              dir="ltr"
              placeholder="hello@megestudio.com"
            />
          </div>
        </SettingsCard>

        {/* Location */}
        <SettingsCard icon={<MapPin className="h-5 w-5" />} title="Location & Map">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Address (English)"
              value={form.address_en}
              onChange={(v) => set('address_en', v)}
              dir="ltr"
            />
            <TextField
              label="Address (Arabic)"
              value={form.address_ar}
              onChange={(v) => set('address_ar', v)}
              dir="rtl"
            />
          </div>
          <TextAreaField
            label="Google Maps Embed Code"
            value={form.google_maps_embed}
            onChange={(v) => set('google_maps_embed', v)}
            rows={3}
            dir="ltr"
            placeholder="https://www.google.com/maps?q=...&output=embed"
          />
          <p className="mt-1 text-xs text-slate-400">
            Paste the map embed URL (the <code>src</code> of the iframe).
          </p>
        </SettingsCard>

        {/* Working hours */}
        <SettingsCard icon={<Clock className="h-5 w-5" />} title="Working Hours">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Hours (English)"
              value={form.working_hours_en}
              onChange={(v) => set('working_hours_en', v)}
              dir="ltr"
            />
            <TextField
              label="Hours (Arabic)"
              value={form.working_hours_ar}
              onChange={(v) => set('working_hours_ar', v)}
              dir="rtl"
            />
          </div>
        </SettingsCard>

        {/* Social */}
        <SettingsCard icon={<Share2 className="h-5 w-5" />} title="Social Links">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Twitter / X"
              value={form.social_twitter}
              onChange={(v) => set('social_twitter', v)}
              dir="ltr"
              placeholder="https://twitter.com/..."
            />
            <TextField
              label="LinkedIn"
              value={form.social_linkedin}
              onChange={(v) => set('social_linkedin', v)}
              dir="ltr"
              placeholder="https://linkedin.com/..."
            />
            <TextField
              label="Instagram"
              value={form.social_instagram}
              onChange={(v) => set('social_instagram', v)}
              dir="ltr"
              placeholder="https://instagram.com/..."
            />
            <TextField
              label="GitHub"
              value={form.social_github}
              onChange={(v) => set('social_github', v)}
              dir="ltr"
              placeholder="https://github.com/..."
            />
          </div>
        </SettingsCard>

        {/* Save bar */}
        <div className="sticky bottom-4 flex justify-end rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-glass-lg backdrop-blur-xl">
          <AdminButton onClick={save} loading={saving} icon={<Save className="h-4 w-4" />}>
            Save Settings
          </AdminButton>
        </div>
      </div>

      {!loaded && (
        <div className="flex justify-center py-20 text-slate-400">
          <Loader2 className="h-6 w-6 animate-spin text-brand-blue" />
        </div>
      )}
    </div>
  );
}

function SettingsCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
          {icon}
        </div>
        <h2 className="text-base font-bold text-brand-navy">{title}</h2>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
