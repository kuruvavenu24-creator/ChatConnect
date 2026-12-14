const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const USERNAME_REGEX = /^[A-Za-z0-9_]{3,30}$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email || '').trim());
}

export function isValidUsername(username) {
  return USERNAME_REGEX.test(String(username || '').trim().replace(/^@/, ''));
}

export function evaluatePasswordStrength(password) {
  const value = String(password || '');
  if (!value) {
    return { score: 0, label: 'Enter a password', percent: 0, hints: [] };
  }

  let score = 0;
  const hints = [];

  if (value.length >= 8) score += 1;
  else hints.push('At least 8 characters');

  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
  else hints.push('Mix uppercase & lowercase');

  if (/\d/.test(value)) score += 1;
  else hints.push('Include a number');

  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  else hints.push('Add a symbol (!@#$%)');

  const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  return {
    score,
    label: labels[score],
    percent: (score / 4) * 100,
    hints,
  };
}

export function passwordsMatch(password, confirmPassword) {
  return Boolean(password) && password === confirmPassword;
}
