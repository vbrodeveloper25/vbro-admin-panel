"use client";

import { type HTMLAttributes } from "react";

export type BadgeVariant = "default" | "success" | "warning" | "error" | "info";

const variantStyles: Record<BadgeVariant, string> = {
  default:
    "bg-vbro-bg-muted text-vbro-fg-muted dark:bg-vbro-border-muted dark:text-vbro-fg-subtle",
  success:
    "bg-vbro-success-bg text-vbro-success dark:bg-vbro-success-bg dark:text-vbro-success",
  warning:
    "bg-vbro-warning-bg text-vbro-warning dark:bg-vbro-warning-bg dark:text-vbro-warning",
  error:
    "bg-vbro-error-bg text-vbro-error dark:bg-vbro-error-bg dark:text-vbro-error",
  info:
    "bg-vbro-info-bg text-vbro-info dark:bg-vbro-info-bg dark:text-vbro-info",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  className = "",
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-vbro-sm px-2 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
