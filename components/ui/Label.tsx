"use client";

import { forwardRef, type LabelHTMLAttributes } from "react";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className = "", required, children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={`block text-sm font-medium text-vbro-fg dark:text-vbro-fg-muted ${className}`}
        {...props}
      >
        {children}
        {required && <span className="ml-0.5 text-vbro-error" aria-hidden>*</span>}
      </label>
    );
  }
);

Label.displayName = "Label";
