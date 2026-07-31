import { useLanguage } from '@/i18n/LanguageContext';
import {
  ArrowRight,
  Play,
  Sparkles,
  TrendingUp,
  Cpu,
  Activity,
  Globe,
  Check,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { TranslationKey } from '@/i18n/types';

export function Hero() {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const stats: { value: string; labelKey: TranslationKey }[] = [
    { value: '120+', labelKey: 'hero.stat.projects' },
    { value: '85+', labelKey: 'hero.stat.clients' },
    { value: '6', labelKey: 'hero.stat.countries' },
    { value: '98%', labelKey: 'hero.stat.rating' },
  ];

  const phases: { key: string; labelKey: TranslationKey; pct: number }[] = [
    { key: 'design', labelKey: 'hero.dashboard.design', pct: 100 },
    { key: 'develop', labelKey: 'hero.dashboard.develop', pct: 86 },
    { key: 'ai', labelKey: 'hero.dashboard.ai', pct: 72 },
    { key: 'launch', labelKey: 'hero.dashboard.launch', pct: 54 },
  ];

  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-brand-snow to-white" />
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-radial-fade blur-2xl" />
        <div className="absolute top-32 -left-24 h-72 w-72 rounded-full bg-brand-sky/20 blur-3xl animate-float-slow" />
        <div className="absolute bottom-10 -right-24 h-80 w-80 rounded-full bg-brand-blue/15 blur-3xl animate-float" />
      </div>

      <div className="container-px grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        {/* Copy */}
        <div className="max-w-xl">
          <div className="animate-slide-up">
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              {t('hero.badge')}
            </span>
          </div>

          <h1
            className="mt-6 animate-slide-up text-4xl font-bold leading-[1.05] tracking-tight text-brand-navy sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            {t('hero.title.1')}
          </h1>

          <p
            className="mt-6 animate-slide-up text-lg leading-relaxed text-slate-600 sm:text-xl"
            style={{ animationDelay: '160ms' }}
          >
            {t('hero.subtitle')}
          </p>

          <div
            className="mt-8 flex animate-slide-up flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '240ms' }}
          >
            <Button
              size="lg"
              icon={<ArrowRight className="h-5 w-5" />}
              iconPosition="right"
              onClick={() => scrollTo('contact')}
            >
              {t('hero.cta.primary')}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              icon={<Play className="h-4 w-4" />}
              iconPosition="left"
              onClick={() => scrollTo('portfolio')}
            >
              {t('hero.cta.secondary')}
            </Button>
          </div>

          {/* Stats */}
          <div
            className="mt-12 grid animate-slide-up grid-cols-2 gap-6 sm:grid-cols-4"
            style={{ animationDelay: '320ms' }}
          >
            {stats.map((s) => (
              <div key={s.labelKey}>
                <div className="text-2xl font-bold text-brand-navy sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-slate-500 sm:text-sm">
                  {t(s.labelKey)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard mockup */}
        <div className="relative animate-fade-in lg:pl-4" style={{ animationDelay: '300ms' }}>
          <DashboardMockup
            title={t('hero.dashboard.title')}
            subtitle={t('hero.dashboard.subtitle')}
            phases={phases.map((p) => ({
              ...p,
              label: t(p.labelKey),
            }))}
            uptime={t('hero.dashboard.uptime')}
            performance={t('hero.dashboard.performance')}
          />
        </div>
      </div>
    </section>
  );
}

interface DashboardMockupProps {
  title: string;
  subtitle: string;
  phases: { key: string; label: string; pct: number }[];
  uptime: string;
  performance: string;
}

function DashboardMockup({ title, subtitle, phases, uptime, performance }: DashboardMockupProps) {
  return (
    <div className="perspective-1000">
      <div className="relative rounded-3xl bg-white/80 p-2 shadow-glass-lg backdrop-blur-xl ring-1 ring-white/60 animate-float-slow">
        {/* Window chrome */}
        <div className="rounded-2xl bg-white shadow-card overflow-hidden">
          <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-green-400/80" />
            <span className="ms-3 text-xs font-medium text-slate-400">mege.studio/dashboard</span>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-brand-navy">{title}</div>
                <div className="text-xs text-slate-400">{subtitle}</div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-600">
                <Activity className="h-3 w-3" /> Live
              </span>
            </div>

            {/* Phase progress */}
            <div className="mt-5 space-y-3">
              {phases.map((p, i) => (
                <div key={p.key}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-600">{p.label}</span>
                    <span className="font-semibold text-brand-blue">{p.pct}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-sky"
                      style={{
                        width: `${p.pct}%`,
                        animation: `slide-up 0.9s cubic-bezier(0.22,1,0.36,1) ${300 + i * 120}ms both`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Metric cards */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              <MetricCard icon={<TrendingUp className="h-4 w-4" />} value="38%" label="Conversion" tint="text-brand-blue" />
              <MetricCard icon={<Globe className="h-4 w-4" />} value="99.9%" label={uptime} tint="text-green-600" />
              <MetricCard icon={<Cpu className="h-4 w-4" />} value="98" label={performance} tint="text-brand-sky" />
            </div>

            {/* AI row */}
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-brand-navy to-brand-deep p-3 text-white">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Sparkles className="h-4 w-4 text-brand-sky" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-semibold">AI Automation Active</div>
                <div className="text-[11px] text-white/60">3 workflows running</div>
              </div>
              <Check className="h-4 w-4 text-green-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -bottom-5 -left-3 hidden animate-float rounded-2xl bg-white p-3 shadow-glass-lg ring-1 ring-slate-100 sm:flex sm:items-center sm:gap-2 lg:-left-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50">
          <Check className="h-4 w-4 text-green-600" />
        </div>
        <div>
          <div className="text-xs font-bold text-brand-navy">Launched</div>
          <div className="text-[10px] text-slate-400">in 18 days</div>
        </div>
      </div>

      {/* Floating badge top */}
      <div className="absolute -top-4 -right-3 hidden animate-float-slow rounded-2xl bg-white p-3 shadow-glass-lg ring-1 ring-slate-100 sm:block lg:-right-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue/10">
            <TrendingUp className="h-4 w-4 text-brand-blue" />
          </div>
          <div>
            <div className="text-xs font-bold text-brand-navy">+38%</div>
            <div className="text-[10px] text-slate-400">growth</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  icon,
  value,
  label,
  tint,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  tint: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3">
      <div className={`mb-1.5 ${tint}`}>{icon}</div>
      <div className="text-base font-bold text-brand-navy">{value}</div>
      <div className="text-[10px] text-slate-400">{label}</div>
    </div>
  );
}
