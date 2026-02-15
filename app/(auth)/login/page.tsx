"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAppDispatch } from "@/store/hooks";
import { setUser, setLoading } from "@/store/slices/authSlice";
import { Button, Input, Alert, Link as UILink } from "@/components/ui";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    dispatch(setLoading(true));
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) {
        setError(signInError.message);
        return;
      }
      dispatch(setUser(data.user));
      router.push("/dashboard");
      router.refresh();
    } finally {
      dispatch(setLoading(false));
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
          Sign in
        </h1>
        <p className="mb-6 text-center text-sm text-vbro-fg-muted dark:text-vbro-fg-subtle">
          Admin panel
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="error">{error}</Alert>
          )}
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
          <Input
            id="password"
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
          <div className="text-right text-sm">
            <UILink href="/forgot-password">Forgot password?</UILink>
          </div>
          <Button type="submit" fullWidth size="lg">
            Sign in
          </Button>
        </form>
      </div>
    </div>
    </div>
  );
}
