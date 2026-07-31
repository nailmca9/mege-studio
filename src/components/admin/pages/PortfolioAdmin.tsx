import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { PageHeader, StateMessage } from '@/components/admin/PageHeader';
import { DataTable, RowActions } from '@/components/admin/DataTable';
import { Modal } from '@/components/admin/Modal';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { AdminButton } from '@/components/admin/AdminButton';
import {
  BilingualInput,
  SelectField,
  NumberField,
  TextField,
} from '@/components/admin/Fields';
import { ImageUpload, ImageThumb } from '@/components/admin/ImageUpload';
import { useToast } from '@/components/admin/Toast';
import { queries } from '@/lib/queries';
import { usePortfolio } from '@/hooks/useContent';
import { PORTFOLIO_CATEGORIES, type PortfolioRow, type PortfolioInput, type PortfolioCategory } from '@/lib/db-types';

const CATEGORY_LABELS: Record<PortfolioCategory, string> = {
  healthcare: 'Healthcare',
  clinics: 'Clinics',
  corporate: 'Corporate',
  restaurants: 'Restaurants',
  landing: 'Landing Pages',
};

const empty: PortfolioInput = {
  category: 'corporate',
  image_url: null,
  project_url: null,
  sort_order: 0,
  title_en: '',
  title_ar: '',
  description_en: '',
  description_ar: '',
};

export function PortfolioAdmin() {
  const { data, loading, error, reload } = usePortfolio();
  const { notify } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PortfolioRow | null>(null);
  const [form, setForm] = useState<PortfolioInput>(empty);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...empty, sort_order: data.length ? data[data.length - 1].sort_order + 1 : 1 });
    setModalOpen(true);
  };

  const openEdit = (row: PortfolioRow) => {
    setEditing(row);
    setForm({
      category: row.category,
      image_url: row.image_url,
      project_url: row.project_url,
      sort_order: row.sort_order,
      title_en: row.title_en,
      title_ar: row.title_ar,
      description_en: row.description_en,
      description_ar: row.description_ar,
    });
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    try {
      if (editing) await queries.updatePortfolio(editing.id, form);
      else await queries.createPortfolio(form);
      notify('success', editing ? 'Project updated' : 'Project created');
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
      await queries.deletePortfolio(deleteId);
      notify('success', 'Project deleted');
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
      queries.updatePortfolio(a.id, { sort_order: b.sort_order }),
      queries.updatePortfolio(b.id, { sort_order: a.sort_order }),
    ]);
    reload();
  };

  return (
    <div>
      <PageHeader
        title="Portfolio Projects"
        subtitle="Showcase your work with images and project links."
        actionLabel="Add New"
        onAction={openAdd}
      />

      <StateMessage loading={loading} error={error} empty={data.length === 0} />

      {!loading && !error && data.length > 0 && (
        <DataTable<PortfolioRow>
          columns={[
            {
              key: 'image',
              label: 'Image',
              render: (row) => <ImageThumb url={row.image_url} alt={row.title_en} />,
            },
            {
              key: 'title',
              label: 'Title',
              render: (row) => (
                <div>
                  <div className="font-semibold text-brand-navy" dir="ltr">{row.title_en}</div>
                  <div className="text-xs text-slate-400" dir="rtl">{row.title_ar}</div>
                </div>
              ),
            },
            {
              key: 'category',
              label: 'Category',
              render: (row) => (
                <span className="rounded-full bg-brand-blue/10 px-2.5 py-1 text-xs font-semibold text-brand-blue">
                  {CATEGORY_LABELS[row.category]}
                </span>
              ),
            },
            {
              key: 'url',
              label: 'Project URL',
              render: (row) =>
                row.project_url ? (
                  <a
                    href={row.project_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline"
                  >
                    Visit <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-300">—</span>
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
        title={editing ? 'Edit Project' : 'Add Project'}
        onClose={() => setModalOpen(false)}
        size="xl"
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Category"
              value={form.category}
              onChange={(v) => setForm((f) => ({ ...f, category: v as PortfolioCategory }))}
              options={PORTFOLIO_CATEGORIES.map((c) => ({ value: c, label: CATEGORY_LABELS[c] }))}
            />
            <NumberField
              label="Sort Order"
              value={form.sort_order}
              onChange={(v) => setForm((f) => ({ ...f, sort_order: v ?? 0 }))}
            />
          </div>

          <ImageUpload
            label="Project Image"
            value={form.image_url}
            onChange={(url) => setForm((f) => ({ ...f, image_url: url }))}
            folder="portfolio"
          />

          <TextField
            label="Project URL"
            value={form.project_url ?? ''}
            onChange={(v) => setForm((f) => ({ ...f, project_url: v || null }))}
            placeholder="https://"
            dir="ltr"
          />

          <BilingualInput
            label="Title"
            valueEn={form.title_en}
            valueAr={form.title_ar}
            onChangeEn={(v) => setForm((f) => ({ ...f, title_en: v }))}
            onChangeAr={(v) => setForm((f) => ({ ...f, title_ar: v }))}
            required
          />

          <BilingualInput
            label="Description / Tag"
            valueEn={form.description_en}
            valueAr={form.description_ar}
            onChangeEn={(v) => setForm((f) => ({ ...f, description_en: v }))}
            onChangeAr={(v) => setForm((f) => ({ ...f, description_ar: v }))}
            required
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
        title="Delete project?"
        message="This will permanently remove the project. The uploaded image stays in storage."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
