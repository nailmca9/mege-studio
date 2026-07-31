import { useState } from 'react';
import { PageHeader, StateMessage } from '@/components/admin/PageHeader';
import { DataTable, RowActions } from '@/components/admin/DataTable';
import { Modal } from '@/components/admin/Modal';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { AdminButton } from '@/components/admin/AdminButton';
import { BilingualInput, NumberField } from '@/components/admin/Fields';
import { useToast } from '@/components/admin/Toast';
import { queries } from '@/lib/queries';
import { useFaqs } from '@/hooks/useContent';
import type { FaqRow, FaqInput } from '@/lib/db-types';

const empty: FaqInput = {
  question_en: '',
  question_ar: '',
  answer_en: '',
  answer_ar: '',
  sort_order: 0,
};

export function FaqsAdmin() {
  const { data, loading, error, reload } = useFaqs();
  const { notify } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<FaqRow | null>(null);
  const [form, setForm] = useState<FaqInput>(empty);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...empty, sort_order: data.length ? data[data.length - 1].sort_order + 1 : 1 });
    setModalOpen(true);
  };

  const openEdit = (row: FaqRow) => {
    setEditing(row);
    setForm({
      question_en: row.question_en,
      question_ar: row.question_ar,
      answer_en: row.answer_en,
      answer_ar: row.answer_ar,
      sort_order: row.sort_order,
    });
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    try {
      if (editing) await queries.updateFaq(editing.id, form);
      else await queries.createFaq(form);
      notify('success', editing ? 'FAQ updated' : 'FAQ created');
      setModalOpen(false);
      reload();
    } catch (e) {
      notify('error', e instanceof Error ? e.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await queries.deleteFaq(deleteId);
      notify('success', 'FAQ deleted');
      reload();
    } catch (e) {
      notify('error', e instanceof Error ? e.message : 'Delete failed');
    } finally {
      setDeleteId(null);
    }
  };

  const move = async (id: string, dir: 'up' | 'down') => {
    const idx = data.findIndex((r) => r.id === id);
    const swap = dir === 'up' ? idx - 1 : idx + 1;
    if (swap < 0 || swap >= data.length) return;
    const a = data[idx];
    const b = data[swap];
    await Promise.all([
      queries.updateFaq(a.id, { sort_order: b.sort_order }),
      queries.updateFaq(b.id, { sort_order: a.sort_order }),
    ]);
    reload();
  };

  return (
    <div>
      <PageHeader
        title="FAQs"
        subtitle="Questions and answers shown on your website."
        actionLabel="Add New"
        onAction={openAdd}
      />

      <StateMessage loading={loading} error={error} empty={data.length === 0} />

      {!loading && !error && data.length > 0 && (
        <DataTable<FaqRow>
          columns={[
            {
              key: 'question',
              label: 'Question',
              render: (row) => (
                <div>
                  <div className="font-semibold text-brand-navy" dir="ltr">{row.question_en}</div>
                  <div className="text-xs text-slate-400" dir="rtl">{row.question_ar}</div>
                </div>
              ),
            },
            {
              key: 'answer',
              label: 'Answer',
              render: (row) => (
                <p className="line-clamp-1 max-w-md text-xs text-slate-500" dir="ltr">
                  {row.answer_en}
                </p>
              ),
            },
          ]}
          rows={data}
          getId={(r) => r.id}
          getOrder={(r) => r.sort_order}
          onMove={move}
          actions={(row) => (
            <RowActions
              onEdit={() => openEdit(row)}
              onDelete={() => setDeleteId(row.id)}
            />
          )}
        />
      )}

      <Modal
        open={modalOpen}
        title={editing ? 'Edit FAQ' : 'Add FAQ'}
        onClose={() => setModalOpen(false)}
      >
        <div className="space-y-4">
          <NumberField
            label="Sort Order"
            value={form.sort_order}
            onChange={(v) => setForm((f) => ({ ...f, sort_order: v ?? 0 }))}
          />

          <BilingualInput
            label="Question"
            valueEn={form.question_en}
            valueAr={form.question_ar}
            onChangeEn={(v) => setForm((f) => ({ ...f, question_en: v }))}
            onChangeAr={(v) => setForm((f) => ({ ...f, question_ar: v }))}
            required
          />

          <BilingualInput
            label="Answer"
            valueEn={form.answer_en}
            valueAr={form.answer_ar}
            onChangeEn={(v) => setForm((f) => ({ ...f, answer_en: v }))}
            onChangeAr={(v) => setForm((f) => ({ ...f, answer_ar: v }))}
            required
            multiline
            rows={5}
          />

          <div className="flex justify-end gap-3 pt-2">
            <AdminButton variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </AdminButton>
            <AdminButton onClick={save} loading={saving}>
              {editing ? 'Save Changes' : 'Create'}
            </AdminButton>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        title="Delete FAQ?"
        message="This will permanently remove the FAQ from your website."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
