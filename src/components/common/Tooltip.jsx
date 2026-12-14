export function Tooltip({ text, position = 'top', children, className = '' }) {
  if (!text) return children;
  return (
    <span className={`tooltip-wrapper tooltip-${position} ${className}`.trim()}>
      {children}
      <span role="tooltip" className="tooltip-bubble">
        {text}
      </span>
    </span>
  );
}
