/**
 * Normalizes email input to lowercase while typing or pasting.
 */
export function sanitizeEmailInput(value) {
  return String(value || '').toLowerCase();
}
