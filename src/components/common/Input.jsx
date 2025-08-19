import React from 'react';

const Input = ({ label, type = 'text', placeholder, value, onChange, required = false }) => (
  <div className="mb-4">
    <label className="block text-purple-600 text-sm font-medium mb-2">
      {label}{required && '*'}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-700"
    />
  </div>
);

export default Input;