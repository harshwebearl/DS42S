import React from 'react';
import { MOBILE_DIGIT_LENGTH, sanitizeMobileInput } from '../../utils/mobileValidation';

/**
 * Controlled 10-digit mobile input that strips non-digits and blocks >10 digits on edit/paste.
 */
export default function MobileInput({
  value = '',
  onValueChange,
  onChange,
  placeholder = '10-digit mobile',
  ...props
}) {
  const handleChange = (event) => {
    const sanitized = sanitizeMobileInput(event.target.value);
    if (onValueChange) {
      onValueChange(sanitized);
    }
    if (onChange) {
      onChange(event, sanitized);
    }
  };

  return (
    <input
      placeholder={placeholder}
      {...props}
      type="tel"
      inputMode="numeric"
      maxLength={MOBILE_DIGIT_LENGTH}
      value={value ?? ''}
      onChange={handleChange}
    />
  );
}
