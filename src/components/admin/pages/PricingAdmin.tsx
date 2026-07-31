import { useState } from 'react';
import { Star } from 'lucide-react';
import { PageHeader, StateMessage } from '@/components/admin/PageHeader';
import { DataTable, RowActions } from '@/components/admin/DataTable';
import { Modal } from '@/components/admin/Modal';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { AdminButton } from '@/components/admin/AdminButton';
import {
  BilingualInput,
  SelectField,
  NumberField,
  ToggleField,
  StringListEditor,
} from '@/components/admin/Fields';
import { useToast } from '@/components/admin/Toast';
import { queries } from '@/lib/queries';
import { usePricing } from '@/hooks/useContent';
import { CURRENCIES, type PricingRow, type PricingInput } from '@/lib/db-types';

const empty: PricingInput = {
  name_en: '',
  name_ar: '',
  tagline_en: '',
  tagline_ar: '',
  price_monthly: null,
  price_yearly: null,
  currency: 'USD',
  features_en: [],
  features_ar: [],
  featured: false,
  cta_en: 'Get Started',
  cta_ar: 'ابدأ الآن',
  sort_order: 0,
};

export function PricingAdmin() {
  const { data, loading, error, reload } = usePricing();
  const { notify } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PricingRow | null>(null);
  const [form, setForm] = useState<PricingInput>(empty);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...empty, sort_order: data.length ? data[data.length - 1].sort_order + 1 : 1 });
    setModalOpen(true);
  };

  const openEdit = (row: PricingRow) => {
    setEditing(row);
    setForm({
      name_en: row.name_en,
      name_ar: row.name_ar,
      tagline_en: row.tagline_en,
      tagline_ar: row.tagline_ar,
      price_monthly: row.price_monthly,
      price_yearly: row.price_yearly,
      currency: row.currency,
      features_en: row.features_en,
      features_ar: row.features_ar,
      featured: row.featured,
      cta_en: row.cta_en,
      cta_ar: row.cta_ar,
      sort_order: row.sort_order,
    });
    setModalOpen(true);
  };

  const save = async () => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        features_en: form.features_en.filter((f) => f.trim() !== ''),
        features_ar: form.features_ar.filter((f) => f.trim() !== ''),
      };
      if (editing) await queries.updatePricing(editing.id, payload);
      else await queries.createPricing(payload);
      notify('success', editing ? 'Plan updated' : 'Plan created');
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
      await queries.deletePricing(deleteId);
      notify('success', 'Plan deleted');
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
      queries.updatePricing(a.id, { sort_order: b.sort_order }),
      queries.updatePricing(b.id, { sort_order: a.sort_order }),
    ]);
    reload();
  };

  return (
    <div>
      <PageHeader
        title="Pricing Plans"
        subtitle="Manage the pricing tiers shown on your website."
        actionLabel="Add New"
        onAction={openAdd}
      />

      <StateMessage loading={loading} error={error} empty={data.length === 0} />

      {!loading && !error && data.length > 0 && (
        <DataTable<PricingRow>
          columns={[
            {
              key: 'name',
              label: 'Plan',
              render: (row) => (
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-brand-navy" dir="ltr">{row.name_en}</span>
                  {row.featured && (
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  )}
                </div>
              ),
            },
            {
              key: 'price',
              label: 'Price',
              render: (row) => (
                <span className="text-xs text-slate-600" dir="ltr">
                  {row.price_monthly != null
                    ? `$${row.price_monthly}/${row.currency} mo`
                    : 'Custom'}
                </span>
              ),
            },
            {
              key: 'features',
              label: 'Features',
              render: (row) => (
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
                  {row.features_en.length} features
                </span>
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
        title={editing ? 'Edit Plan' : 'Add Plan'}
        onClose={() => setModalOpen(false)}
        size="xl"
      >
        <div className="space-y-4">
          <BilingualInput
            label="Plan Name"
            valueEn={form.name_en}
            valueAr={form.name_ar}
            onChangeEn={(v) => setForm((f) => ({ ...f, name_en: v }))}
            onChangeAr={(v) => setForm((f) => ({ ...f, name_ar: v }))}
            required
          />

          <BilingualInput
            label="Tagline"
            valueEn={form.tagline_en}
            valueAr={form.tagline_ar}
            onChangeEn={(v) => setForm((f) => ({ ...f, tagline_en: v }))}
            onChangeAr={(v) => setForm((f) => ({ ...f, tagline_ar: v }))}
            required
            multiline
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <NumberField
              label="Monthly Price"
              value={form.price_monthly}
              onChange={(v) => setForm((f) => ({ ...f, price_monthly: v }))}
              placeholder="Leave empty for custom"
            />
            <NumberField
              label="Yearly Price"
              value={form.price_yearly}
              onChange={(v) => setForm((f) => ({ ...f, price_yearly: v }))}
              placeholder="Optional"
            />
            <SelectField
              label="Currency"
              value={form.currency}
              onChange={(v) => setForm((f) => ({ ...f, currency: v }))}
              options={CURRENCIES.map((c) => ({ value: c, label: c }))}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField
              label="Sort Order"
              value={form.sort_order}
              onChange={(v) => setForm((f) => ({ ...f, sort_order: v ?? 0 }))}
            />
            <div className="flex items-end">
              <ToggleField
                label="Featured (highlight as most popular)"
                checked={form.featured}
                onChange={(v) => setForm((f) => ({ ...f, featured: v }))}
              />
            </div>
          </div>

          <BilingualInput
            label="Button Text (CTA)"
            valueEn={form.cta_en}
            valueAr={form.cta_ar}
            onChangeEn={(v) => setForm((f) => ({ ...f, cta_en: v }))}
            onChangeAr={(v) => setForm((f) => ({ ...f, cta_ar: v }))}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <StringListEditor
              label="Features (English)"
              items={form.features_en}
              onChange={(items) => setForm((f) => ({ ...f, features_en: items }))}
            />
            <StringListEditor
              label="Features (Arabic)"
              items={form.features_ar}
              onChange={(items) => setForm((f) => ({ ...f, features_ar: items }))}
            />
          </div>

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
        title="Delete plan?"
        message="This will permanently remove the pricing plan from your website."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
