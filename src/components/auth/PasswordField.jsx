import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { evaluatePasswordStrength } from '../../utils/validators';

export function PasswordField({
  id,
  name,
  label,
  value,
  onChange,
  placeholder = 'Enter password',
  autoComplete = 'current-password',
  minLength = 8,
  maxLength = 128,
  required = true,
  error = '',
  showStrength = false,
}) {
  const [visible, setVisible] = useState(false);
  const strength = showStrength ? evaluatePasswordStrength(value) : null;

  return (
    <div className="stack-sm">
      <div className={`form-field ${error ? 'form-field-error' : ''}`.trim()}>
        <label htmlFor={id}>{label}</label>
        <div className="password-input-wrap">
          <input
            id={id}
            name={name || id}
            type={visible ? 'text' : 'password'}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            autoComplete={autoComplete}
            minLength={minLength}
            maxLength={maxLength}
            required={required}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
          />
          <button
            type="button"
            className="password-toggle-btn"
            onClick={() => setVisible((prev) => !prev)}
            aria-label={visible ? `Hide ${label}` : `Show ${label}`}
            title={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
          </button>
        </div>
        {error && (
          <small id={`${id}-error`} className="field-error-text" role="alert">
            {error}
          </small>
        )}
      </div>

      {showStrength && value && (
        <div className="password-strength" aria-live="polite">
          <div className="strength-bars" aria-hidden="true">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`strength-bar ${step <= strength.score ? `active tone-${strength.tone}` : ''}`.trim()}
              />
            ))}
          </div>
          <small>
            Password strength: <strong>{strength.label}</strong>
          </small>
        </div>
      )}
    </div>
  );
}
