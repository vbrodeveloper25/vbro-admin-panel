"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";

export type IconButtonSize = "sm" | "md" | "lg";

const sizeStyles: Record<IconButtonSize, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: IconButtonSize;
  variant?: "ghost" | "secondary" | "outline";
}

const variantStyles = {
  ghost:
    "text-vbro-fg-muted hover:bg-vbro-bg-muted hover:text-vbro-fg dark:text-vbro-fg-subtle dark:hover:bg-vbro-bg-muted",
  secondary:
    "bg-vbro-bg-muted text-vbro-fg hover:bg-vbro-border dark:bg-vbro-bg-muted dark:hover:bg-vbro-border-muted",
  outline:
    "border border-vbro-border bg-vbro-bg-elevated text-vbro-fg hover:bg-vbro-bg-muted dark:border-vbro-border dark:bg-vbro-bg-muted dark:hover:bg-vbro-bg-elevated",
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className = "",
      size = "md",
      variant = "ghost",
      type = "button",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={[
          "inline-flex shrink-0 items-center justify-center rounded-vbro font-medium transition-colors duration-[var(--vbro-duration)] focus:outline-none focus-visible:ring-2 focus-visible:ring-vbro-fg-muted focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          sizeStyles[size],
          variantStyles[variant],
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";
