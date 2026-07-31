import { useState } from 'react';
import { Star } from 'lucide-react';
import { PageHeader, StateMessage } from '@/components/admin/PageHeader';
import { DataTable, RowActions } from '@/components/admin/DataTable';
import { Modal } from '@/components/admin/Modal';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { AdminButton } from '@/components/admin/AdminButton';
import {
  BilingualInput,
  NumberField,
  StarRatingInput,
} from '@/components/admin/Fields';
import { ImageUpload, ImageThumb } from '@/components/admin/ImageUpload';
import { useToast } from '@/components/admin/Toast';
import { queries } from '@/lib/queries';
import { useTestimonials } from '@/hooks/useContent';
import type { TestimonialRow, TestimonialInput } from '@/lib/db-types';

const empty: TestimonialInput = {
  client_name: '',
  client_name_ar: '',
  company: '',
  role: '',
  role_ar: '',
  star_rating: 5,
  review_text_en: '',
  review_text_ar: '',
  avatar_url: null,
  sort_order: 0,
};

export function TestimonialsAdmin() {
  const { data, loading, error, reload } = useTestimonials();
  const { notify } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TestimonialRow | null>(null);
  const [form, setForm] = useState<TestimonialInput>(empty);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...empty, sort_order: data.length ? data[data.length - 1].sort_order + 1 : 1 });
    setModalOpen(true);
  };

  const openEdit = (row: TestimonialRow) => {
    setEditing(row);
    setForm({
      client_name: row.client_name,
      client_name_ar: row.client_name_ar,
      company: row.company,
      role: row.role,
      role_ar: row.role_ar,
      star_rating: row.star_rating,
      review_text_en: row.review_text_en,
      review_text_ar: row.review_text_ar,
      avatar_url: row.avatar_url,
      sort_order: row.sort_order,
    });
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    try {
      if (editing) await queries.updateTestimonial(editing.id, form);
      else await queries.createTestimonial(form);
      notify('success', editing ? 'Testimonial updated' : 'Testimonial created');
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
      await queries.deleteTestimonial(deleteId);
      notify('success', 'Testimonial deleted');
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
      queries.updateTestimonial(a.id, { sort_order: b.sort_order }),
      queries.updateTestimonial(b.id, { sort_order: a.sort_order }),
    ]);
    reload();
  };

  return (
    <div>
      <PageHeader
        title="Testimonials"
        subtitle="Client reviews displayed on your website."
        actionLabel="Add New"
        onAction={openAdd}
      />

      <StateMessage loading={loading} error={error} empty={data.length === 0} />

      {!loading && !error && data.length > 0 && (
        <DataTable<TestimonialRow>
          columns={[
            {
              key: 'avatar',
              label: 'Client',
              render: (row) => (
                <div className="flex items-center gap-3">
                  <ImageThumb url={row.avatar_url} alt={row.client_name} />
                  <div>
                    <div className="font-semibold text-brand-navy" dir="ltr">{row.client_name}</div>
                    <div className="text-xs text-slate-400">{row.company}</div>
                  </div>
                </div>
              ),
            },
            {
              key: 'rating',
              label: 'Rating',
              render: (row) => (
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${i < row.star_rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`}
                    />
                  ))}
                </div>
              ),
            },
            {
              key: 'review',
              label: 'Review',
              render: (row) => (
                <p className="line-clamp-1 max-w-md text-xs text-slate-500" dir="ltr">
                  {row.review_text_en}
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
        title={editing ? 'Edit Testimonial' : 'Add Testimonial'}
        onClose={() => setModalOpen(false)}
        size="xl"
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <BilingualInput
              label="Client Name"
              valueEn={form.client_name}
              valueAr={form.client_name_ar}
              onChangeEn={(v) => setForm((f) => ({ ...f, client_name: v }))}
              onChangeAr={(v) => setForm((f) => ({ ...f, client_name_ar: v }))}
              required
            />
            <BilingualInput
              label="Role"
              valueEn={form.role}
              valueAr={form.role_ar}
              onChangeEn={(v) => setForm((f) => ({ ...f, role: v }))}
              onChangeAr={(v) => setForm((f) => ({ ...f, role_ar: v }))}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-brand-navy">Company</span>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-all focus:border-brand-blue focus:outline-none focus:ring-4 focus:ring-brand-blue/15"
              />
            </label>
            <StarRatingInput
              value={form.star_rating}
              onChange={(v) => setForm((f) => ({ ...f, star_rating: v }))}
            />
          </div>

          <ImageUpload
            label="Avatar"
            value={form.avatar_url}
            onChange={(url) => setForm((f) => ({ ...f, avatar_url: url }))}
            folder="avatars"
            aspect="square"
          />

          <BilingualInput
            label="Review Text"
            valueEn={form.review_text_en}
            valueAr={form.review_text_ar}
            onChangeEn={(v) => setForm((f) => ({ ...f, review_text_en: v }))}
            onChangeAr={(v) => setForm((f) => ({ ...f, review_text_ar: v }))}
            required
            multiline
            rows={4}
          />

          <NumberField
            label="Sort Order"
            value={form.sort_order}
            onChange={(v) => setForm((f) => ({ ...f, sort_order: v ?? 0 }))}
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
        title="Delete testimonial?"
        message="This will permanently remove the testimonial from your website."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
