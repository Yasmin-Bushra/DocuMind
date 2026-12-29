export const passwordRules = [
  { label: 'At least 8 characters', test: (value: string) => value.length >= 8 },
  {
    label: 'One uppercase and one lowercase letter',
    test: (value: string) => /[A-Z]/.test(value) && /[a-z]/.test(value),
  },
  { label: 'One number', test: (value: string) => /\d/.test(value) },
];

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isStrongPassword(value: string) {
  return passwordRules.every((rule) => rule.test(value));
}

export function validateName(value: string) {
  if (!value.trim()) return 'Full name is required.';
  if (value.trim().length < 2) return 'Enter your full name.';
  return '';
}

export function validateEmail(value: string) {
  if (!value.trim()) return 'Email address is required.';
  if (!isValidEmail(value)) return 'Enter a valid email address.';
  return '';
}

export function validatePassword(value: string) {
  if (!value) return 'Password is required.';
  if (!isStrongPassword(value)) return 'Password does not meet the requirements below.';
  return '';
}

export function validateConfirmPassword(value: string, password: string) {
  if (!value) return 'Please confirm your password.';
  if (value !== password) return 'Passwords do not match.';
  return '';
}

export function wait(ms = 750) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}
