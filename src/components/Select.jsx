import React from 'react';

/**
 * Reusable Select Dropdown Component
 * Props:
 * - label: Text to display above the dropdown
 * - name: Name attribute used to update the form state
 * - value: Current state value of the selected option
 * - onChange: Function to execute on changing the selection
 * - options: Array of option objects { value, label } or option strings
 * - required: Boolean indicating if input is required (default: true)
 */
const Select = ({ label, name, value, onChange, options = [], required = true }) => {
  return (
    <div className="input-group">
      <label htmlFor={name} className="input-label">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="input-field select-field"
      >
        <option value="" disabled>
          Select {label.toLowerCase()}
        </option>
        {options.map((option, index) => {
          const optValue = typeof option === 'object' ? option.value : option;
          const optLabel = typeof option === 'object' ? option.label : option;
          return (
            <option key={index} value={optValue}>
              {optLabel}
            </option>
          );
        })}
      </select>
    </div>
  );
};

export default Select;
