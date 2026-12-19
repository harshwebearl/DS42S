import React from 'react';
import { PAN_LENGTH, PAN_REGEX, sanitizePanInput } from '../../utils/panValidation';

/**
 * Controlled 10-character PAN Card input with uppercase alphanumeric sanitization and format hint.
 */
export default function PanInput({
  value = '',
  onValueChange,
  onChange,
  placeholder = 'ABCDE1234F',
  className = 'w-full px-3 py-2 rounded-lg border border-slate-300 font-mono uppercase',
  ...props
}) {
  const normalizedValue = String(value ?? '').trim().toUpperCase();
  const hasValue = normalizedValue.length > 0;
  const isValid = PAN_REGEX.test(normalizedValue);

  const handleChange = (event) => {
    const sanitized = sanitizePanInput(event.target.value);
    if (onValueChange) {
      onValueChange(sanitized);
    }
    if (onChange) {
      onChange(event, sanitized);
    }
  };

  return (
    <div>
      <input
        placeholder={placeholder}
        autoCapitalize="characters"
        {...props}
        type="text"
        maxLength={PAN_LENGTH}
        value={value ?? ''}
        onChange={handleChange}
        className={className}
      />
      {hasValue && (
        <p className={`mt-1 text-[10px] ${isValid ? 'text-emerald-700' : 'text-rose-600'}`}>
          {isValid ? 'Valid PAN format' : 'Format: 5 letters + 4 digits + 1 letter (e.g. ABCDE1234F)'}
        </p>
      )}
    </div>
  );
}
