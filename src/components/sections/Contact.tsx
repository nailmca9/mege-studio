import { useState, type FormEvent } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/i18n/LanguageContext';
import { useSettings } from '@/context/SettingsContext';
import { useServices } from '@/hooks/useContent';
import { supabase } from '@/lib/supabase';
import {
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';

const BUDGETS = ['< $1,000', '$1,000 – $5,000', '$5,000 – $15,000', '$15,000+'];

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  message: '',
};

export function Contact() {
  const { t, lang } = useLanguage();
  const { settings } = useSettings();
  const { data: services } = useServices();
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const whatsapp = settings.whatsapp || '966500000000';
  const email = settings.email || 'hello@megestudio.com';
  const phone = settings.phone || '+966 50 000 0000';
  const mapEmbed =
    settings.google_maps_embed ||
    'https://www.google.com/maps?q=Riyadh,Saudi%20Arabia&output=embed';

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = t('contact.form.required');
    if (!form.email.trim()) next.email = t('contact.form.required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = t('contact.form.invalidEmail');
    if (!form.message.trim()) next.message = t('contact.form.required');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    try {
      if (!supabase) throw new Error('Database not configured');
      const { error } = await supabase.from('contact_submissions').insert({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        company: form.company.trim() || null,
        service: form.service || null,
        budget: form.budget || null,
        message: form.message.trim(),
      });
      if (error) throw error;
      setStatus('success');
      setForm(initialForm);
      setTimeout(() => setStatus('idle'), 6000);
    } catch {
      setStatus('error');
    }
  };

  const inputBase =
    'w-full rounded-2xl border bg-white px-4 py-3 text-sm text-brand-navy placeholder:text-slate-400 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-brand-blue/15';
  const inputOk = 'border-slate-200 focus:border-brand-blue';
  const inputErr = 'border-red-300 focus:border-red-400 focus:ring-red-100';

  const contactCards = [
    {
      icon: MessageSquare,
      labelKey: 'contact.info.whatsapp' as const,
      value: whatsapp,
      href: `https://wa.me/${whatsapp}`,
      tint: 'from-green-400 to-green-600',
    },
    {
      icon: Mail,
      labelKey: 'contact.info.email' as const,
      value: email,
      href: `mailto:${email}`,
      tint: 'from-brand-blue to-brand-deep',
    },
    {
      icon: Phone,
      labelKey: 'contact.info.phone' as const,
      value: phone,
      href: `tel:${phone.replace(/\s/g, '')}`,
      tint: 'from-brand-sky to-brand-blue',
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-brand-snow" />
        <div className="absolute bottom-0 left-1/2 h-72 w-[700px] -translate-x-1/2 rounded-full bg-radial-fade blur-2xl" />
      </div>

      <div className="container-px">
        <SectionHeading
          eyebrow="contact.eyebrow"
          title="contact.title"
          subtitle="contact.subtitle"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {/* Left: info + map */}
          <div className="lg:col-span-2 space-y-5">
            <Reveal>
              <div className="space-y-3">
                {contactCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <a
                      key={card.labelKey}
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glass-lg"
                    >
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${card.tint} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-400">{t(card.labelKey)}</div>
                        <div className="text-sm font-semibold text-brand-navy" dir="ltr">{card.value}</div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="grid grid-cols-2 gap-3">
                <InfoTile
                  icon={<MapPin className="h-5 w-5" />}
                  label={t('contact.info.location')}
                  value={lang === 'ar' ? (settings.address_ar ?? t('contact.info.location.value')) : (settings.address_en ?? t('contact.info.location.value'))}
                />
                <InfoTile
                  icon={<Clock className="h-5 w-5" />}
                  label={t('contact.info.hours')}
                  value={lang === 'ar' ? (settings.working_hours_ar ?? t('contact.info.hours.value')) : (settings.working_hours_en ?? t('contact.info.hours.value'))}
                />
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-card">
                <iframe
                  title="MEGE Studio location"
                  src={mapEmbed}
                  className="h-52 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <Reveal delay={100}>
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-slate-100 bg-white p-6 shadow-glass-lg sm:p-8"
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t('contact.form.name')} error={errors.name} required>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder={t('contact.form.name.ph')}
                      className={`${inputBase} ${errors.name ? inputErr : inputOk}`}
                    />
                  </Field>

                  <Field label={t('contact.form.email')} error={errors.email} required>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder={t('contact.form.email.ph')}
                      className={`${inputBase} ${errors.email ? inputErr : inputOk}`}
                      dir="ltr"
                    />
                  </Field>

                  <Field label={t('contact.form.phone')}>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder={t('contact.form.phone.ph')}
                      className={`${inputBase} ${inputOk}`}
                      dir="ltr"
                    />
                  </Field>

                  <Field label={t('contact.form.company')}>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => update('company', e.target.value)}
                      placeholder={t('contact.form.company.ph')}
                      className={`${inputBase} ${inputOk}`}
                    />
                  </Field>

                  <Field label={t('contact.form.service')}>
                    <select
                      value={form.service}
                      onChange={(e) => update('service', e.target.value)}
                      className={`${inputBase} ${inputOk} appearance-none cursor-pointer`}
                    >
                      <option value="">{t('contact.form.service.select')}</option>
                      {services.map((s) => (
                        <option key={s.id} value={lang === 'ar' ? s.title_ar : s.title_en}>
                          {lang === 'ar' ? s.title_ar : s.title_en}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label={t('contact.form.budget')}>
                    <select
                      value={form.budget}
                      onChange={(e) => update('budget', e.target.value)}
                      className={`${inputBase} ${inputOk} appearance-none cursor-pointer`}
                    >
                      <option value="">{t('contact.form.budget.select')}</option>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="mt-4">
                  <Field label={t('contact.form.message')} error={errors.message} required>
                    <textarea
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      placeholder={t('contact.form.message.ph')}
                      rows={5}
                      className={`${inputBase} ${errors.message ? inputErr : inputOk} resize-none`}
                    />
                  </Field>
                </div>

                <div className="mt-6">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto"
                    icon={
                      status === 'submitting' ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : status === 'success' ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <Send className="h-5 w-5" />
                      )
                    }
                    iconPosition="right"
                  >
                    {status === 'submitting' ? t('contact.form.sending') : t('contact.form.submit')}
                  </Button>
                </div>

                {status === 'success' && (
                  <div role="status" className="mt-4 flex items-center gap-2.5 rounded-2xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    {t('contact.form.success')}
                  </div>
                )}
                {status === 'error' && (
                  <div role="alert" className="mt-4 flex items-center gap-2.5 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    {t('contact.form.error')}
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy">
        {label}
        {required && <span className="text-brand-blue"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

function InfoTile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
        {icon}
      </div>
      <div className="text-xs font-medium text-slate-400">{label}</div>
      <div className="mt-0.5 text-sm font-semibold text-brand-navy">{value}</div>
    </div>
  );
}
