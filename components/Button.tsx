import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className = "",
  variant = "primary",
  size = "md",
  fullWidth = false,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-none font-medium transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

  const variants = {
    primary:
      "bg-coffee-900 text-white hover:bg-coffee-800 shadow-sm hover:shadow-md focus:ring-coffee-900 tracking-widest uppercase text-xs font-bold",
    secondary:
      "bg-coffee-50 text-coffee-900 hover:bg-coffee-100 focus:ring-coffee-500 tracking-widest uppercase text-xs font-bold",
    outline:
      "border border-coffee-900 text-coffee-900 hover:bg-coffee-50 focus:ring-coffee-900 bg-transparent tracking-widest uppercase text-xs font-bold",
    ghost:
      "bg-transparent hover:bg-coffee-50 text-coffee-900 tracking-widest uppercase text-xs font-bold",
    danger:
      "bg-red-500 text-white hover:bg-red-600 shadow-sm focus:ring-red-500 tracking-widest uppercase text-xs font-bold",
    white:
      "bg-white text-coffee-900 hover:bg-gray-100 shadow-md hover:shadow-lg focus:ring-white tracking-widest uppercase text-xs font-bold",
    "outline-white":
      "border border-white text-white hover:bg-white/10 focus:ring-white bg-transparent tracking-widest uppercase text-xs font-bold",
  };

  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-6 py-2 text-sm",
    lg: "h-12 px-8 text-base",
    icon: "h-10 w-10",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
