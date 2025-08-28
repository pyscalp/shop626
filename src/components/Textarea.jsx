import React from 'react';

/**
 * @param {object} props
 * @param {string} props.id - The unique ID for the textarea.
 * @param {string} props.label - The label text for the textarea.
 * @param {string} [props.placeholder=''] - The placeholder text.
 * @param {string} [props.value] - The current value of the textarea (controlled component).
 * @param {function} [props.onChange] - The change handler for the textarea.
 * @param {string} [props.className=''] - Additional CSS classes for the textarea.
 * @param {string} [props.error] - Error message to display.
 * @param {object} [props.register] - React Hook Form register function.
 */
const Textarea = ({ id, label, placeholder = '', value, onChange, className = '', error, register, ...props }) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-text mb-1">
        {label}
      </label>
      <textarea
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows="4"
        className={`w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${className} ${error ? 'border-red-500' : ''}`}
        {...(register && register(id))}
        {...props}
      ></textarea>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Textarea;