import { useState, useEffect } from 'react';
import { Mail, Phone, Building2, Trash2, MailOpen, Inbox as InboxIcon } from 'lucide-react';
import { PageHeader } from '@/components/admin/PageHeader';
import { Modal } from '@/components/admin/Modal';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { AdminButton } from '@/components/admin/AdminButton';
import { useToast } from '@/components/admin/Toast';
import { queries } from '@/lib/queries';
import type { ContactSubmissionRow } from '@/lib/db-types';

const STATUS_STYLES: Record<ContactSubmissionRow['status'], string> = {
  new: 'bg-green-50 text-green-600',
  read: 'bg-slate-100 text-slate-500',
  replied: 'bg-brand-blue/10 text-brand-blue',
  archived: 'bg-amber-50 text-amber-600',
};

export function SubmissionsAdmin() {
  const { notify } = useToast();
  const [data, setData] = useState<ContactSubmissionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewing, setViewing] = useState<ContactSubmissionRow | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await queries.listSubmissions());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleRead = async (row: ContactSubmissionRow) => {
    const next = row.status === 'new' ? 'read' : 'new';
    try {
      await queries.updateSubmissionStatus(row.id, next);
      notify('success', next === 'read' ? 'Marked as read' : 'Marked as unread');
      load();
    } catch (e) {
      notify('error', e instanceof Error ? e.message : 'Update failed');
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await queries.deleteSubmission(deleteId);
      notify('success', 'Submission deleted');
      load();
    } catch (e) {
      notify('error', e instanceof Error ? e.message : 'Delete failed');
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div>
      <PageHeader
        title="Contact Submissions"
        subtitle="Messages received from your website contact form."
        actionLabel="Refresh"
        onAction={load}
      />

      {loading ? (
        <div className="flex justify-center py-20 text-slate-400">
          <InboxIcon className="h-6 w-6 animate-pulse text-brand-blue" />
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 px-5 py-4 text-sm font-medium text-red-600">
          {error}
        </div>
      ) : data.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center text-sm text-slate-400">
          No submissions yet.
        </div>
      ) : (
        <div className="space-y-3">
          {data.map((row) => (
            <div
              key={row.id}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition-all hover:shadow-glass-lg"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-brand-navy">{row.name}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${STATUS_STYLES[row.status]}`}
                    >
                      {row.status}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(row.created_at).toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1" dir="ltr">
                      <Mail className="h-3 w-3" /> {row.email}
                    </span>
                    {row.phone && (
                      <span className="inline-flex items-center gap-1" dir="ltr">
                        <Phone className="h-3 w-3" /> {row.phone}
                      </span>
                    )}
                    {row.company && (
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="h-3 w-3" /> {row.company}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">{row.message}</p>
                  {(row.service || row.budget) && (
                    <div className="mt-2 flex gap-2">
                      {row.service && (
                        <span className="rounded-full bg-brand-blue/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand-blue">
                          {row.service}
                        </span>
                      )}
                      {row.budget && (
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">
                          {row.budget}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    onClick={() => setViewing(row)}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold text-brand-blue transition-colors hover:bg-brand-blue/10"
                  >
                    View
                  </button>
                  <button
                    onClick={() => toggleRead(row)}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100"
                    title={row.status === 'new' ? 'Mark as read' : 'Mark as unread'}
                  >
                    {row.status === 'new' ? (
                      <MailOpen className="h-4 w-4" />
                    ) : (
                      <Mail className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    onClick={() => setDeleteId(row.id)}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-500 transition-colors hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail modal */}
      <Modal
        open={!!viewing}
        title="Submission Details"
        onClose={() => setViewing(null)}
        size="lg"
      >
        {viewing && (
          <div className="space-y-4">
            <DetailRow label="Name" value={viewing.name} />
            <div className="grid gap-4 sm:grid-cols-2">
              <DetailRow label="Email" value={viewing.email} ltr />
              <DetailRow label="Phone" value={viewing.phone ?? '—'} ltr />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <DetailRow label="Company" value={viewing.company ?? '—'} />
              <DetailRow label="Date" value={new Date(viewing.created_at).toLocaleString()} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <DetailRow label="Service" value={viewing.service ?? '—'} />
              <DetailRow label="Budget" value={viewing.budget ?? '—'} />
            </div>
            <div>
              <span className="mb-1.5 block text-sm font-semibold text-brand-navy">Message</span>
              <p className="rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                {viewing.message}
              </p>
            </div>
            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <AdminButton
                variant="ghost"
                onClick={() => toggleRead(viewing)}
                icon={viewing.status === 'new' ? <MailOpen className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
              >
                {viewing.status === 'new' ? 'Mark as Read' : 'Mark as Unread'}
              </AdminButton>
              <a href={`mailto:${viewing.email}`}>
                <AdminButton icon={<Mail className="h-4 w-4" />}>Reply by Email</AdminButton>
              </a>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        title="Delete submission?"
        message="This will permanently remove the submission."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}

function DetailRow({ label, value, ltr }: { label: string; value: string; ltr?: boolean }) {
  return (
    <div>
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <span className="text-sm font-medium text-brand-navy" dir={ltr ? 'ltr' : undefined}>
        {value}
      </span>
    </div>
  );
}
