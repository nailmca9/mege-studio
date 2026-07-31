import type { ReactNode } from 'react';

const baseInput =
  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-brand-navy placeholder:text-slate-400 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-brand-blue/15';
const okBorder = 'border-slate-200 focus:border-brand-blue';
const errBorder = 'border-red-300 focus:border-red-400 focus:ring-red-100';

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  error,
  required,
  type = 'text',
  dir,
}: {
  label: string;
  value: string | null;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  type?: string;
  dir?: 'ltr' | 'rtl';
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy">
        {label}
        {required && <span className="text-brand-blue"> *</span>}
      </span>
      <input
        type={type}
        value={value ?? ''}
        dir={dir}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${baseInput} ${error ? errBorder : okBorder}`}
      />
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  placeholder,
  required,
}: {
  label: string;
  value: number | null;
  onChange: (v: number | null) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy">
        {label}
        {required && <span className="text-brand-blue"> *</span>}
      </span>
      <input
        type="number"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
        placeholder={placeholder}
        className={`${baseInput} ${okBorder}`}
      />
    </label>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  required,
  dir,
}: {
  label: string;
  value: string | null;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  dir?: 'ltr' | 'rtl';
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy">
        {label}
        {required && <span className="text-brand-blue"> *</span>}
      </span>
      <textarea
        value={value ?? ''}
        dir={dir}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`${baseInput} ${okBorder} resize-none`}
      />
    </label>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy">
        {label}
        {required && <span className="text-brand-blue"> *</span>}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${baseInput} ${okBorder} cursor-pointer appearance-none`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function BilingualInput({
  label,
  valueEn,
  valueAr,
  onChangeEn,
  onChangeAr,
  required,
  multiline,
  rows = 4,
}: {
  label: string;
  valueEn: string;
  valueAr: string;
  onChangeEn: (v: string) => void;
  onChangeAr: (v: string) => void;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy">
        {label}
        {required && <span className="text-brand-blue"> *</span>}
      </span>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {multiline ? (
          <>
            <textarea
              value={valueEn}
              onChange={(e) => onChangeEn(e.target.value)}
              rows={rows}
              dir="ltr"
              placeholder="English"
              className={`${baseInput} ${okBorder} resize-none`}
            />
            <textarea
              value={valueAr}
              onChange={(e) => onChangeAr(e.target.value)}
              rows={rows}
              dir="rtl"
              placeholder="العربية"
              className={`${baseInput} ${okBorder} resize-none`}
            />
          </>
        ) : (
          <>
            <input
              type="text"
              value={valueEn}
              onChange={(e) => onChangeEn(e.target.value)}
              dir="ltr"
              placeholder="English"
              className={`${baseInput} ${okBorder}`}
            />
            <input
              type="text"
              value={valueAr}
              onChange={(e) => onChangeAr(e.target.value)}
              dir="rtl"
              placeholder="العربية"
              className={`${baseInput} ${okBorder}`}
            />
          </>
        )}
      </div>
    </div>
  );
}

export function ToggleField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
      <span className="text-sm font-semibold text-brand-navy">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${
          checked ? 'bg-brand-blue' : 'bg-slate-200'
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-300 ${
            checked ? 'left-6' : 'left-1'
          }`}
        />
      </button>
    </label>
  );
}

export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

export function StarRatingInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy">Star Rating</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className={`text-2xl transition-transform hover:scale-110 ${
              n <= value ? 'text-amber-400' : 'text-slate-200'
            }`}
            aria-label={`${n} stars`}
          >
            ★
          </button>
        ))}
      </div>
    </div>
  );
}

export function StringListEditor({
  label,
  items,
  onChange,
  placeholder = 'Add an item and press Enter',
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <span className="mb-1.5 block text-sm font-semibold text-brand-navy">{label}</span>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[i] = e.target.value;
                onChange(next);
              }}
              className={`${baseInput} ${okBorder}`}
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              className="shrink-0 rounded-lg px-2.5 py-2 text-xs font-semibold text-red-500 transition-colors hover:bg-red-50"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...items, ''])}
          className="rounded-lg border border-dashed border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition-colors hover:border-brand-blue/40 hover:text-brand-blue"
        >
          + Add feature
        </button>
      </div>
    </div>
  );
}
