import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

type Variant = 'primary' | 'ghost' | 'danger' | 'subtle';

interface AdminButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  icon?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-brand-blue to-brand-deep text-white shadow-sm hover:-translate-y-0.5 hover:shadow-glow',
  ghost:
    'bg-white text-brand-navy border border-slate-200 hover:border-brand-blue/40 hover:text-brand-blue',
  danger: 'bg-red-500 text-white hover:bg-red-600 hover:-translate-y-0.5',
  subtle: 'text-slate-600 hover:bg-slate-100',
};

export function AdminButton({
  variant = 'primary',
  loading,
  icon,
  children,
  className = '',
  disabled,
  ...props
}: AdminButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 disabled:opacity-60 disabled:pointer-events-none ${
        variants[variant]
      } ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        icon && <span className="shrink-0">{icon}</span>
      )}
      {children}
    </button>
  );
}
