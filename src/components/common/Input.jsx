export function Input({
  id,
  label,
  hint,
  error,
  className = '',
  as = 'input',
  children,
  ...rest
}) {
  const FieldTag = as;
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : '']
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className={`form-field ${error ? 'form-field-error' : ''} ${className}`.trim()}>
      {label && <label htmlFor={id}>{label}</label>}
      <FieldTag
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      >
        {children}
      </FieldTag>
      {hint && !error && <small id={`${id}-hint`}>{hint}</small>}
      {error && (
        <small id={`${id}-error`} className="field-error-text" role="alert">
          {error}
        </small>
      )}
    </div>
  );
}
