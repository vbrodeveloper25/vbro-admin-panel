"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<
  ButtonVariant,
  string
> = {
  primary:
    "bg-vbro-primary text-white hover:bg-vbro-primary-hover dark:bg-vbro-primary dark:text-vbro-fg dark:hover:bg-vbro-primary-hover",
  secondary:
    "bg-vbro-bg-muted text-vbro-fg hover:bg-vbro-border dark:bg-vbro-bg-muted dark:text-vbro-fg dark:hover:bg-vbro-border-muted",
  ghost:
    "text-vbro-fg-muted hover:bg-vbro-bg-muted hover:text-vbro-fg dark:text-vbro-fg-subtle dark:hover:bg-vbro-bg-muted",
  danger:
    "bg-vbro-error-bg text-vbro-error hover:opacity-90 dark:bg-vbro-error-bg dark:text-vbro-error",
  outline:
    "border border-vbro-border bg-transparent text-vbro-fg hover:bg-vbro-bg-muted dark:border-vbro-border dark:hover:bg-vbro-bg-muted",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm rounded-vbro",
  md: "h-10 px-4 text-sm rounded-vbro-lg",
  lg: "h-12 px-6 text-base rounded-vbro-lg",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = "",
      variant = "primary",
      size = "md",
      fullWidth,
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={[
          "inline-flex items-center justify-center font-medium transition-colors duration-[var(--vbro-duration)] ease-[var(--vbro-ease)] focus:outline-none focus-visible:ring-2 focus-visible:ring-vbro-fg-muted focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && "w-full",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
