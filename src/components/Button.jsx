import React from 'react';

/**
 * Reusable Button Component
 * Props:
 * - type: HTML button type (button, submit, reset)
 * - text: Text label shown on the button
 */
const Button = ({ type = 'button', text }) => {
  return (
    <button type={type} className="custom-button">
      {text}
    </button>
  );
};

export default Button;
