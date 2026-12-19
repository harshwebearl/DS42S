export const MOBILE_DIGIT_LENGTH = 10;
export const MOBILE_VALIDATION_ERROR = 'Mobile number must be exactly 10 digits.';

/**
 * Strips non-digit characters and caps mobile input at 10 digits.
 */
export function sanitizeMobileInput(value) {
  return String(value || '').replace(/\D/g, '').slice(0, MOBILE_DIGIT_LENGTH);
}

/**
 * Validates an optional mobile number: empty is valid; non-empty must be 10 digits.
 */
export function isValidOptionalMobile(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return true;
  return /^\d{10}$/.test(trimmed);
}
