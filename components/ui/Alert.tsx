"use client";

import { type HTMLAttributes } from "react";

export type AlertVariant = "success" | "error" | "warning" | "info";

const variantStyles: Record<AlertVariant, string> = {
  success:
    "bg-vbro-success-bg text-vbro-success dark:bg-vbro-success-bg dark:text-vbro-success",
  error:
    "bg-vbro-error-bg text-vbro-error dark:bg-vbro-error-bg dark:text-vbro-error",
  warning:
    "bg-vbro-warning-bg text-vbro-warning dark:bg-vbro-warning-bg dark:text-vbro-warning",
  info:
    "bg-vbro-info-bg text-vbro-info dark:bg-vbro-info-bg dark:text-vbro-info",
};

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
}

export function Alert({
  className = "",
  variant = "info",
  ...props
}: AlertProps) {
  return (
    <div
      role="alert"
      className={[
        "rounded-vbro px-3 py-2 text-sm",
        variantStyles[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
