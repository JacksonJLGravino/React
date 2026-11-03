import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

const timeSelectVariants = cva(
  "inline-flex min-w-20 items-center justify-center rounded-lg border px-4 py-2 font-sans text-sm transition-colors enabled:cursor-pointer disabled:cursor-not-allowed",
  {
    variants: {
      selected: {
        false:
          "border-gray-500 bg-gray-600 text-gray-200 enabled:hover:border-gray-400 enabled:hover:bg-gray-500",
        true: "border-yellow bg-gray-700 text-yellow enabled:hover:border-yellow-light",
      },
      unavailable: {
        false: "",
        true: "border-gray-600 bg-transparent text-gray-500",
      },
    },
    defaultVariants: {
      selected: false,
    },
  },
);

type TimeSelectProps = ComponentPropsWithoutRef<"button"> &
  VariantProps<typeof timeSelectVariants> & {
    children: ReactNode;
  };

export function TimeSelect({
  children,
  className,
  disabled = false,
  selected = false,
  unavailable = false,
  type = "button",
  ...props
}: TimeSelectProps) {
  const isSelected = selected ?? false;

  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      aria-pressed={isSelected}
      className={timeSelectVariants({
        selected: isSelected,
        unavailable,
        className: `${className ?? ""} enabled:active:border-yellow-light enabled:active:bg-gray-700 disabled:border-gray-600 disabled:bg-transparent disabled:text-gray-500`,
      })}
    >
      {children}
    </button>
  );
}
