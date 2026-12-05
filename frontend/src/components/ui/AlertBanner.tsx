import type { HTMLAttributes, ReactNode } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export type AlertTone = 'info' | 'warning' | 'error' | 'success';

export interface AlertBannerProps extends HTMLAttributes<HTMLDivElement> {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  action?: ReactNode;
}

const ALERT_STYLES: Record<AlertTone, { container: string; iconColor: string }> = {
  info: {
    container: 'border-sky-300 bg-sky-50 text-sky-950',
    iconColor: 'text-sky-800',
  },
  warning: {
    container: 'border-amber-300 bg-amber-50 text-amber-950',
    iconColor: 'text-amber-800',
  },
  error: {
    container: 'border-red-300 bg-red-50 text-red-950',
    iconColor: 'text-red-800',
  },
  success: {
    container: 'border-emerald-300 bg-emerald-50 text-emerald-950',
    iconColor: 'text-emerald-800',
  },
};

function AlertIcon({ tone, className }: { tone: AlertTone; className: string }) {
  switch (tone) {
    case 'warning':
      return <AlertTriangle className={`h-5 w-5 shrink-0 ${className}`} aria-hidden="true" />;
    case 'error':
      return <AlertCircle className={`h-5 w-5 shrink-0 ${className}`} aria-hidden="true" />;
    case 'success':
      return <CheckCircle2 className={`h-5 w-5 shrink-0 ${className}`} aria-hidden="true" />;
    case 'info':
    default:
      return <Info className={`h-5 w-5 shrink-0 ${className}`} aria-hidden="true" />;
  }
}

/**
 * Prominent status banner for station advisories, offline notices, and validation alerts.
 */
export function AlertBanner({
  tone = 'info',
  title,
  children,
  action,
  className = '',
  ...props
}: AlertBannerProps) {
  const styles = ALERT_STYLES[tone];
  const role = tone === 'error' || tone === 'warning' ? 'alert' : 'status';

  return (
    <div
      role={role}
      className={`flex items-start gap-3 rounded-card border p-3.5 text-sm leading-6 ${styles.container} ${className}`.trim()}
      {...props}
    >
      <div className="mt-0.5">
        <AlertIcon tone={tone} className={styles.iconColor} />
      </div>
      <div className="min-w-0 flex-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        <div className={title ? 'mt-0.5' : ''}>{children}</div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
