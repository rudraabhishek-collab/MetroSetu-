import type { HTMLAttributes, ReactNode } from 'react';

export type CardTone = 'default' | 'pink' | 'purple' | 'aqua';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  tone?: CardTone;
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const TONE_CLASSES: Record<CardTone, string> = {
  default: 'border-slate-200 bg-surface-card',
  pink: 'border-metro-pink/30 bg-surface-card border-l-4 border-l-metro-pink',
  purple: 'border-metro-purple/30 bg-surface-card border-l-4 border-l-metro-purple',
  aqua: 'border-metro-aqua/30 bg-surface-card border-l-4 border-l-metro-aqua',
};

const PADDING_CLASSES: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-6',
};

/**
 * High-contrast scannable surface container for commuter workflows.
 */
export function Card({
  children,
  tone = 'default',
  interactive = false,
  padding = 'md',
  className = '',
  ...props
}: CardProps) {
  const interactiveClasses = interactive
    ? 'transition-shadow hover:shadow-card-hover focus-within:ring-2 focus-within:ring-metro-purple'
    : '';

  return (
    <div
      className={`rounded-card border shadow-card ${TONE_CLASSES[tone]} ${PADDING_CLASSES[padding]} ${interactiveClasses} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
