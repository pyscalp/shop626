import React from 'react';

/**
 * @param {object} props
 * @param {string} props.id - The unique ID for the input.
 * @param {string} props.label - The label text for the input.
 * @param {string} props.type - The type of the input (e.g., 'text', 'email', 'password').
 * @param {string} [props.placeholder=''] - The placeholder text.
 * @param {string} [props.value] - The current value of the input (controlled component).
 * @param {function} [props.onChange] - The change handler for the input.
 * @param {string} [props.className=''] - Additional CSS classes for the input.
 * @param {string} [props.error] - Error message to display.
 * @param {object} [props.register] - React Hook Form register function.
 */
const Input = ({ id, label, type, placeholder = '', value, onChange, className = '', error, register, ...props }) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-text mb-1">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${className} ${error ? 'border-red-500' : ''}`}
        {...(register && register(id))}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Input;