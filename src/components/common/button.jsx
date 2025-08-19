import React from 'react';

const Button = ({ children, variant = 'primary', onClick, disabled = false }) => {
  const baseClasses = "w-full py-4 rounded-lg font-medium text-lg transition-all duration-200";
  const variants = {
    primary: "bg-purple-600 text-white hover:bg-purple-700 active:bg-purple-800",
    secondary: "bg-purple-200 text-purple-800 hover:bg-purple-300 active:bg-purple-400",
    disabled: "bg-gray-400 text-white cursor-not-allowed"
  };

  return (
    <button
      className={`${baseClasses} ${disabled ? variants.disabled : variants[variant]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;