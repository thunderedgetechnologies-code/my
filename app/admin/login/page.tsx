"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const data = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: data.get("username"),
        password: data.get("password"),
      }),
    });
    setPending(false);
    if (!res.ok) {
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setError(body.error || "Could not sign in");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 px-5">
      <div className="w-full max-w-md border border-white/10 bg-navy-900 p-8 text-white">
        <Image
          src="/brand/logo-white.png"
          alt="Thunder Edge Technologies"
          width={220}
          height={71}
          className="h-10 w-auto"
        />
        <p className="eyebrow mt-8 text-cyan-300">Website administration</p>
        <h1 className="display mt-3 text-3xl font-semibold">Staff login</h1>
        <p className="mt-3 text-sm text-white/60">
          Separate from the customer hosting portal. Use this to manage pages,
          enquiries, and site copy.
        </p>
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <label className="block text-xs tracking-wide uppercase">
            Username
            <input
              name="username"
              required
              autoComplete="username"
              className="mt-1.5 h-12 w-full border border-white/15 bg-navy-950 px-3 text-sm text-white outline-none focus:border-cyan-300"
            />
          </label>
          <label className="block text-xs tracking-wide uppercase">
            Password
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="mt-1.5 h-12 w-full border border-white/15 bg-navy-950 px-3 text-sm text-white outline-none focus:border-cyan-300"
            />
          </label>
          {error ? <p className="text-sm text-red-300">{error}</p> : null}
          <Button disabled={pending} className="w-full">
            {pending ? "Signing in…" : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
}
