export function Badge({ children, tone = 'cyan', className = '' }) {
  return (
    <span className={`ui-badge ui-badge-${tone} ${className}`.trim()}>
      {children}
    </span>
  );
}
