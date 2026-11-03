import type { ComponentProps, ReactNode } from "react";

type ButtonProps = ComponentProps<"button"> & {
  children: ReactNode;
};

export function Button({
  children,
  className = "",
  disabled = false,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={`
        w-full rounded-lg px-4 py-3 bg-yellow text-title-sm 
        text-gray-900 border-2 border-yellow transition-colors
        font-sans hover:border-yellow-light active:bg-yellow-dark
        active:border-yellow-dark cursor-pointer
        disabled:cursor-not-allowed disabled:opacity-50 
        ${className}`}
    >
      {children}
    </button>
  );
}
