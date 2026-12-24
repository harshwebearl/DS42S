import React from 'react';
import { sanitizeEmailInput } from '../../utils/emailValidation';

/**
 * Controlled email input that forces lowercase characters on edit/paste.
 */
export default function EmailInput({
  value = '',
  onValueChange,
  onChange,
  ...props
}) {
  const handleChange = (event) => {
    const sanitized = sanitizeEmailInput(event.target.value);
    if (onValueChange) {
      onValueChange(sanitized);
    }
    if (onChange) {
      onChange(event, sanitized);
    }
  };

  return (
    <input
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      {...props}
      type="email"
      value={value ?? ''}
      onChange={handleChange}
    />
  );
}
