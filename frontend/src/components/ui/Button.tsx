import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-metro-purple text-white hover:bg-metro-purple-dark active:bg-metro-purple-dark border border-transparent',
  secondary:
    'bg-metro-pink text-white hover:bg-metro-pink-dark active:bg-metro-pink-dark border border-transparent',
  outline:
    'bg-surface-card text-slate-900 border border-slate-300 hover:bg-slate-100 active:bg-slate-200',
  ghost:
    'bg-transparent text-slate-800 border border-transparent hover:bg-slate-100 active:bg-slate-200',
  danger:
    'bg-red-700 text-white hover:bg-red-800 active:bg-red-900 border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] min-w-[44px] px-3 py-2 text-sm',
  md: 'min-h-[44px] min-w-[44px] px-4 py-2.5 text-base',
  lg: 'min-h-[48px] min-w-[48px] px-5 py-3 text-base',
};

/**
 * Accessible button enforcing >= 44x44px touch targets and WCAG AA contrast.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading);

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-metro-purple focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`.trim()}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      <span>{children}</span>
    </button>
  );
}
