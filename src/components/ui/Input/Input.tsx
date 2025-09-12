import React, { forwardRef, useState } from 'react';

interface InputProps {
  label?: string;
  placeholder?: string;
  className?: string;
  type?: 'text' | 'email' | 'password' | 'search';
  value?: string;
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      placeholder,
      className = '',
      type = 'text',
      value,
      defaultValue,
      onChange: controlledOnChange,
      disabled = false,
      required = false,
      error,
      helperText,
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue || '');

    // Controlled vs Uncontrolled 구분
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (controlledOnChange) {
        controlledOnChange(e);
      } else {
        setInternalValue(e.target.value);
      }
    };

    const inputId = label
      ? `input-${label.toLowerCase().replace(/\s+/g, '-')}`
      : undefined;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-primary  mb-1"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          type={type}
          value={value ? value : currentValue}
          defaultValue={!isControlled ? currentValue : undefined}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`
            w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent

            ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 '}
            ${
              disabled
                ? 'bg-gray-100  cursor-not-allowed'
                : 'hover:border-gray-400 '
            }
            ${className}
          `}
          aria-label={label || placeholder}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            error
              ? `${inputId}-error`
              : helperText
                ? `${inputId}-helper`
                : undefined
          }
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1 text-sm text-red-600 ">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="mt-1 text-sm text-gray-500 ">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
