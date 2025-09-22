import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function Button({ children, className = "", ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`px-4 py-2 rounded-xl font-semibold transition 
                 bg-blue-500 hover:bg-blue-600 text-white ${className}`}
    >
      {children}
    </button>
  );
}
