export function LoadingSkeleton({ variant = 'card', count = 3, className = '' }) {
  const items = Array.from({ length: count }, (_, idx) => idx);

  if (variant === 'list') {
    return (
      <div className={`skeleton-stack ${className}`.trim()} aria-busy="true" aria-label="Loading items">
        {items.map((idx) => (
          <div key={idx} className="skeleton-row">
            <span className="skeleton-circle" />
            <div className="skeleton-lines">
              <span className="skeleton-line skeleton-line-md" />
              <span className="skeleton-line skeleton-line-sm" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`skeleton-grid ${className}`.trim()} aria-busy="true" aria-label="Loading content">
      {items.map((idx) => (
        <div key={idx} className="skeleton-card">
          <span className="skeleton-line skeleton-line-lg" />
          <span className="skeleton-line skeleton-line-md" />
          <span className="skeleton-line skeleton-line-sm" />
        </div>
      ))}
    </div>
  );
}
