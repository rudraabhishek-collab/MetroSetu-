import type { HTMLAttributes, ReactNode } from 'react';
import { CheckCircle2, AlertTriangle, ShieldCheck, Info } from 'lucide-react';

export type BadgeVariant =
  | 'operational'
  | 'skipped'
  | 'verified'
  | 'estimate'
  | 'pink'
  | 'purple'
  | 'aqua'
  | 'neutral';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: BadgeVariant;
  showIcon?: boolean;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  operational: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  skipped: 'bg-amber-100 text-amber-950 border-amber-300',
  verified: 'bg-sky-100 text-sky-900 border-sky-300',
  estimate: 'bg-slate-100 text-slate-800 border-slate-300',
  pink: 'bg-metro-pink-tint text-metro-pink-dark border-metro-pink/30',
  purple: 'bg-metro-purple-tint text-metro-purple-dark border-metro-purple/30',
  aqua: 'bg-metro-aqua-tint text-metro-aqua-dark border-metro-aqua/30',
  neutral: 'bg-slate-100 text-slate-800 border-slate-200',
};

function renderBadgeIcon(variant: BadgeVariant) {
  switch (variant) {
    case 'operational':
      return <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'skipped':
      return <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'verified':
      return <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'estimate':
      return <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    default:
      return null;
  }
}

/**
 * Compact status pill with WCAG AA contrast for transit status and verification state.
 */
export function Badge({
  children,
  variant = 'neutral',
  showIcon = true,
  className = '',
  ...props
}: BadgeProps) {
  const icon = showIcon ? renderBadgeIcon(variant) : null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5 ${VARIANT_CLASSES[variant]} ${className}`.trim()}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}
