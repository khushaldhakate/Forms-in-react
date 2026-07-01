import React from 'react';

/**
 * Reusable Input Component
 * Props:
 * - label: Text to display above the input field
 * - type: Input field type (text, email, date, number, etc.)
 * - name: Name attribute used to update the form state
 * - value: Current state value of the input field
 * - onChange: Function to execute on typing
 * - placeholder: Temporary instruction text inside the input
 * - required: Whether the field is mandatory (default: true)
 * - min: Minimum value (e.g. for numbers or dates)
 * - max: Maximum value (e.g. for numbers or dates)
 * - pattern: RegEx pattern for native browser validation
 * - title: Custom browser tooltip/validation message matching the pattern
 */
const Input = ({ 
  label, 
  type = 'text', 
  name, 
  value, 
  onChange, 
  placeholder, 
  required = true,
  min,
  max,
  pattern,
  title
}) => {
  return (
    <div className="input-group">
      <label htmlFor={name} className="input-label">
        {label}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        pattern={pattern}
        title={title}
        className="input-field"
      />
    </div>
  );
};

export default Input;
