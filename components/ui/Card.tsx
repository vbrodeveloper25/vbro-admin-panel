"use client";

import { type HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingMap = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export function Card({
  className = "",
  padding = "md",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={[
        "rounded-vbro-xl border border-vbro-border bg-vbro-bg-elevated dark:border-vbro-border-muted dark:bg-vbro-bg-muted",
        paddingMap[padding],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className = "",
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`mb-4 border-b border-vbro-border pb-4 dark:border-vbro-border-muted ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className = "",
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={`text-lg font-semibold text-vbro-fg dark:text-vbro-fg ${className}`}
      {...props}
    />
  );
}

export function CardDescription({
  className = "",
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`mt-0.5 text-sm text-vbro-fg-muted ${className}`} {...props} />
  );
}

export function CardContent({
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={className} {...props} />;
}

export function CardFooter({
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`mt-4 flex items-center gap-2 border-t border-vbro-border pt-4 dark:border-vbro-border-muted ${className}`}
      {...props}
    />
  );
}
