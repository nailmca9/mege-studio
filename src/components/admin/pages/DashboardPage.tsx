import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Palette,
  FolderKanban,
  CreditCard,
  MessageSquareQuote,
  HelpCircle,
  Inbox,
  Settings,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { queries } from '@/lib/queries';
import type {
  ServiceRow,
  PortfolioRow,
  PricingRow,
  TestimonialRow,
  FaqRow,
  ContactSubmissionRow,
} from '@/lib/db-types';

export function DashboardPage() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [recent, setRecent] = useState<ContactSubmissionRow[]>([]);
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    (async () => {
      const [s, p, pr, t, f, sub] = await Promise.all([
        queries.listServices().catch(() => [] as ServiceRow[]),
        queries.listPortfolio().catch(() => [] as PortfolioRow[]),
        queries.listPricing().catch(() => [] as PricingRow[]),
        queries.listTestimonials().catch(() => [] as TestimonialRow[]),
        queries.listFaqs().catch(() => [] as FaqRow[]),
        queries.listSubmissions().catch(() => [] as ContactSubmissionRow[]),
      ]);
      setCounts({
        services: s.length,
        portfolio: p.length,
        pricing: pr.length,
        testimonials: t.length,
        faqs: f.length,
        submissions: sub.length,
      });
      setRecent(sub.slice(0, 5));
      setNewCount(sub.filter((x) => x.status === 'new').length);
    })();
  }, []);

  const cards = [
    { key: 'services', label: 'Services', icon: Palette, to: '/admin/services', tint: 'from-brand-blue to-brand-deep' },
    { key: 'portfolio', label: 'Portfolio', icon: FolderKanban, to: '/admin/portfolio', tint: 'from-brand-sky to-brand-blue' },
    { key: 'pricing', label: 'Pricing Plans', icon: CreditCard, to: '/admin/pricing', tint: 'from-brand-deep to-brand-navy' },
    { key: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote, to: '/admin/testimonials', tint: 'from-brand-blue to-brand-sky' },
    { key: 'faqs', label: 'FAQs', icon: HelpCircle, to: '/admin/faqs', tint: 'from-brand-navy to-brand-deep' },
    { key: 'submissions', label: 'Submissions', icon: Inbox, to: '/admin/submissions', tint: 'from-brand-sky to-brand-deep' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-navy">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">
        Welcome back. Here's an overview of your website content.
      </p>

      {/* Stats grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.key}
              to={card.to}
              className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-lg"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.tint} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand-blue" />
              </div>
              <div className="mt-4 text-3xl font-bold text-brand-navy">
                {counts[card.key] ?? '—'}
              </div>
              <div className="mt-0.5 text-sm text-slate-500">{card.label}</div>
            </Link>
          );
        })}
      </div>

      {/* Recent submissions */}
      <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-brand-navy">Recent Submissions</h2>
            {newCount > 0 && (
              <span className="rounded-full bg-brand-blue/10 px-2.5 py-1 text-xs font-bold text-brand-blue">
                {newCount} new
              </span>
            )}
          </div>
          <Link
            to="/admin/submissions"
            className="text-xs font-semibold text-brand-blue hover:underline"
          >
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-400">No submissions yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-slate-50">
            {recent.map((sub) => (
              <div key={sub.id} className="flex items-center justify-between py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-brand-navy">{sub.name}</span>
                    {sub.status === 'new' && (
                      <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-600">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="truncate text-xs text-slate-400" dir="ltr">
                    {sub.email} · {new Date(sub.created_at).toLocaleDateString()}
                  </p>
                </div>
                <TrendingUp className="h-4 w-4 shrink-0 text-slate-300" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Settings shortcut */}
      <Link
        to="/admin/settings"
        className="mt-4 flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glass-lg"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy text-white">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-brand-navy">Site Settings</div>
            <div className="text-xs text-slate-500">Logo, contact info, social links, map</div>
          </div>
        </div>
        <ArrowRight className="h-4 w-4 text-slate-300" />
      </Link>
    </div>
  );
}
