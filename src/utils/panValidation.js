export const PAN_LENGTH = 10;
export const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
export const PAN_VALIDATION_ERROR = 'PAN Card must be 10 characters in valid format (e.g. ABCDE1234F).';

/**
 * Normalizes PAN input to uppercase alphanumeric characters and caps length at 10.
 */
export function sanitizePanInput(value) {
  return String(value || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, PAN_LENGTH);
}

/**
 * Validates an optional PAN Card value: empty is valid; non-empty must match AAAAA9999A.
 */
export function isValidOptionalPan(value) {
  const normalized = String(value || '').trim().toUpperCase();
  if (!normalized) return true;
  return PAN_REGEX.test(normalized);
}
