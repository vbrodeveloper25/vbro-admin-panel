"use client";

import { forwardRef, type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  label?: React.ReactNode;
  hint?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className = "",
      error,
      label,
      hint,
      id: idProp,
      ...props
    },
    ref
  ) => {
    const id = idProp ?? props.name ?? undefined;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={id}
            className="mb-1.5 block text-sm font-medium text-vbro-fg dark:text-vbro-fg-muted"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={[
            "w-full rounded-vbro-lg border bg-vbro-bg-elevated px-3 py-2 text-vbro-fg placeholder-vbro-fg-subtle transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-vbro-fg-muted/30 focus:border-vbro-fg-muted",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error
              ? "border-vbro-error focus:ring-vbro-error/30 focus:border-vbro-error"
              : "border-vbro-border dark:border-vbro-border-muted dark:bg-vbro-bg-muted",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        {hint && (
          <p
            className={`mt-1.5 text-sm ${error ? "text-vbro-error" : "text-vbro-fg-muted"}`}
          >
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
