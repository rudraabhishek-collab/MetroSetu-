import type { ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  icon?: ReactNode;
}

/**
 * Recoverable error card with optional retry trigger.
 */
export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  retryLabel = 'Try again',
  icon,
}: ErrorStateProps) {
  return (
    <Card role="alert" className="border-red-300 bg-red-50/70">
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 text-red-700">
            {icon ?? <AlertCircle className="h-5 w-5" aria-hidden="true" />}
          </div>
          <div>
            <h3 className="text-base font-semibold text-red-950">{title}</h3>
            <p className="mt-0.5 text-sm leading-6 text-red-900">{message}</p>
          </div>
        </div>
        {onRetry ? (
          <Button variant="outline" size="sm" onClick={onRetry}>
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>{retryLabel}</span>
            </span>
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
