import React from 'react';

const RadioGroup = ({ label, options, value, onChange, required = false }) => (
  <div className="mb-6">
    <label className="block text-purple-600 text-sm font-medium mb-3">
      {label}{required && '*'}
    </label>
    <div className="flex gap-6">
      {options.map((option) => (
        <label key={option.value} className="flex items-center cursor-pointer">
          <input
            type="radio"
            name={label}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange(e.target.value)}
            className="hidden"
          />
          <div className={`w-5 h-5 rounded-full border-2 mr-2 flex items-center justify-center ${
            value === option.value ? 'border-purple-600' : 'border-gray-300'
          }`}>
            {value === option.value && (
              <div className="w-3 h-3 rounded-full bg-purple-600"></div>
            )}
          </div>
          <span className="text-gray-700">{option.label}</span>
        </label>
      ))}
    </div>
  </div>
);

export default RadioGroup;