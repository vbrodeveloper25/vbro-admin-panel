"use client";

import NextLink from "next/link";
import { type ComponentProps } from "react";

export type LinkProps = ComponentProps<typeof NextLink>;

export function Link({ className = "", ...props }: LinkProps) {
  return (
    <NextLink
      className={`text-vbro-fg-muted underline-offset-4 hover:underline hover:text-vbro-fg dark:text-vbro-fg-subtle dark:hover:text-vbro-fg-muted ${className}`}
      {...props}
    />
  );
}
