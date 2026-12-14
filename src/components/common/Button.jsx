export function Button({
  children,
  variant = 'secondary',
  type = 'button',
  className = '',
  disabled = false,
  ...rest
}) {
  const variantClass =
    variant === 'primary'
      ? 'btn-primary'
      : variant === 'danger'
        ? 'btn-danger'
        : variant === 'ghost'
          ? 'btn-ghost'
          : 'btn-secondary';

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${variantClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
