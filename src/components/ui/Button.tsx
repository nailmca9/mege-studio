import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'ghost' | 'white' | 'outline-light';
type Size = 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/30 disabled:opacity-60 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-brand-blue to-brand-deep text-white shadow-glow hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-10px_rgba(37,99,235,0.5)]',
  ghost:
    'bg-white text-brand-navy border border-slate-200 shadow-card hover:border-brand-blue/40 hover:-translate-y-0.5 hover:text-brand-blue',
  white:
    'bg-white text-brand-blue hover:bg-brand-snow hover:-translate-y-0.5 shadow-card',
  'outline-light':
    'bg-white/5 text-white border border-white/25 backdrop-blur-md hover:bg-white/15 hover:-translate-y-0.5',
};

const sizes: Record<Size, string> = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-[15px]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'lg',
    icon,
    iconPosition = 'right',
    className = '',
    children,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </button>
  );
});
