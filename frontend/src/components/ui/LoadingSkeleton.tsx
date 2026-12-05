export interface LoadingSkeletonProps {
  lines?: number;
  variant?: 'card' | 'list';
  label?: string;
}

/**
 * Accessible loading placeholder for transit cards and assistant responses.
 */
export function LoadingSkeleton({
  lines = 3,
  variant = 'card',
  label = 'Loading content',
}: LoadingSkeletonProps) {
  const rows = Array.from({ length: Math.max(1, lines) });

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className={`animate-pulse ${
        variant === 'card'
          ? 'rounded-card border border-slate-200 bg-surface-card p-4 shadow-card'
          : 'space-y-3'
      }`}
    >
      {variant === 'card' ? <div className="mb-3 h-5 w-1/3 rounded bg-slate-200" /> : null}
      <div className="space-y-2.5">
        {rows.map((_, idx) => (
          <div
            key={idx}
            className={`h-4 rounded bg-slate-200 ${idx === rows.length - 1 ? 'w-2/3' : 'w-full'}`}
          />
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
