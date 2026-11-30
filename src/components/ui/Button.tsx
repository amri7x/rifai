import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const baseClasses = [
  "inline-flex items-center justify-center gap-2",
  "min-h-11 rounded-lg px-5 py-3",
  "text-sm font-semibold",
  "transition-colors duration-150",
  "motion-reduce:transition-none",
  "focus-visible:outline-none",
  "focus-visible:ring-2 focus-visible:ring-focus-ring",
  "focus-visible:ring-offset-2",
  "disabled:cursor-not-allowed disabled:opacity-60",
].join(" ");

const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    "bg-primary text-primary-foreground",
    "hover:bg-primary-hover",
    "active:bg-primary-active",
    "disabled:hover:bg-primary",
    "disabled:active:bg-primary",
  ].join(" "),

  secondary: [
    "border border-primary bg-surface text-primary",
    "hover:bg-secondary-hover",
    "active:bg-secondary-active",
    "disabled:hover:bg-surface",
    "disabled:active:bg-surface",
  ].join(" "),
};

export function Button({
  variant = "primary",
  type = "button",
  disabled = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}