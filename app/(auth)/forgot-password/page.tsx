"use client";

import { useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { Button, Input, Alert, Link as UILink } from "@/components/ui";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${typeof window !== "undefined" ? window.location.origin : ""}/login`,
      });
      if (resetError) {
        setError(resetError.message);
        return;
      }
      setSent(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-vbro-bg dark:bg-vbro-bg">
      <div className="w-full max-w-sm">
        <div className="rounded-vbro-xl border border-vbro-border bg-vbro-bg-elevated p-8 shadow-[var(--vbro-shadow-md)] dark:border-vbro-border-muted dark:bg-vbro-bg-muted">
          <div className="mb-8 flex justify-center">
            <Image
              src="/vbro-logo.png"
              alt="VBRO"
              width={80}
              height={64}
              className="h-16 w-auto object-contain"
            />
          </div>
          <h1 className="mb-2 text-center text-xl font-semibold text-vbro-fg dark:text-vbro-fg">
            Forgot password
          </h1>
          <p className="mb-6 text-center text-sm text-vbro-fg-muted dark:text-vbro-fg-subtle">
            Enter your email to receive a reset link
          </p>
          {sent ? (
            <div className="space-y-4">
              <Alert variant="success">Check your email for the reset link.</Alert>
              <UILink href="/login" className="block text-center">
                Back to sign in
              </UILink>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <Alert variant="error">{error}</Alert>}
              <Input
                id="email"
                type="email"
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="you@example.com"
              />
              <Button type="submit" fullWidth size="lg" disabled={loading}>
                {loading ? "Sending…" : "Send reset link"}
              </Button>
              <UILink href="/login" className="block text-center">
                Back to sign in
              </UILink>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
