import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { PageHeader, StateMessage } from '@/components/admin/PageHeader';
import { DataTable, RowActions } from '@/components/admin/DataTable';
import { Modal } from '@/components/admin/Modal';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { AdminButton } from '@/components/admin/AdminButton';
import {
  BilingualInput,
  SelectField,
  NumberField,
} from '@/components/admin/Fields';
import { useToast } from '@/components/admin/Toast';
import { queries } from '@/lib/queries';
import { useServices } from '@/hooks/useContent';
import { getIcon, iconNames } from '@/lib/iconRegistry';
import type { ServiceRow, ServiceInput } from '@/lib/db-types';

const empty: ServiceInput = {
  icon: 'Sparkles',
  sort_order: 0,
  title_en: '',
  title_ar: '',
  description_en: '',
  description_ar: '',
};

export function ServicesAdmin() {
  const { data, loading, error, reload } = useServices();
  const { notify } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ServiceRow | null>(null);
  const [form, setForm] = useState<ServiceInput>(empty);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...empty, sort_order: data.length ? data[data.length - 1].sort_order + 1 : 1 });
    setModalOpen(true);
  };

  const openEdit = (row: ServiceRow) => {
    setEditing(row);
    setForm({
      icon: row.icon,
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
      if (editing) await queries.updateService(editing.id, form);
      else await queries.createService(form);
      notify('success', editing ? 'Service updated' : 'Service created');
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
      await queries.deleteService(deleteId);
      notify('success', 'Service deleted');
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
      queries.updateService(a.id, { sort_order: b.sort_order }),
      queries.updateService(b.id, { sort_order: a.sort_order }),
    ]);
    reload();
  };

  const PreviewIcon = getIcon(form.icon);

  return (
    <div>
      <PageHeader
        title="Services"
        subtitle="Manage the services displayed on your website."
        actionLabel="Add New"
        onAction={openAdd}
      />

      <StateMessage loading={loading} error={error} empty={data.length === 0} />

      {!loading && !error && data.length > 0 && (
        <DataTable<ServiceRow>
          columns={[
            {
              key: 'icon',
              label: 'Icon',
              render: (row) => {
                const Icon = getIcon(row.icon);
                return (
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                    <Icon className="h-4 w-4" />
                  </div>
                );
              },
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
              key: 'desc',
              label: 'Description',
              render: (row) => (
                <p className="line-clamp-1 max-w-md text-xs text-slate-500" dir="ltr">
                  {row.description_en}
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
        title={editing ? 'Edit Service' : 'Add Service'}
        onClose={() => setModalOpen(false)}
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Icon"
              value={form.icon}
              onChange={(v) => setForm((f) => ({ ...f, icon: v }))}
              options={iconNames.map((n) => ({ value: n, label: n }))}
            />
            <div className="flex items-end">
              <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5">
                <span className="text-xs font-semibold text-slate-400">Preview</span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-deep text-white">
                  <PreviewIcon className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>

          <NumberField
            label="Sort Order"
            value={form.sort_order}
            onChange={(v) => setForm((f) => ({ ...f, sort_order: v ?? 0 }))}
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
            label="Description"
            valueEn={form.description_en}
            valueAr={form.description_ar}
            onChangeEn={(v) => setForm((f) => ({ ...f, description_en: v }))}
            onChangeAr={(v) => setForm((f) => ({ ...f, description_ar: v }))}
            required
            multiline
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
        title="Delete service?"
        message="This will permanently remove the service from your website. This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
