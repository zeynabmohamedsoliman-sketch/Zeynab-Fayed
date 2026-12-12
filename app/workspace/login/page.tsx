"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function WorkspaceLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (loginError) {
      setError("Unable to sign in. Check your email and password.");
      setLoading(false);
      return;
    }

    router.replace("/workspace");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F7F2] px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#E4E5DD] bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
          MAETHOR OS
        </p>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[#20221F]">
          Welcome back.
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#686B64]">
          Sign in to access your MAETHOR workspace.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <label className="block text-sm font-medium text-[#20221F]">
            Email address
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 outline-none focus:border-[#8DAA22]"
              placeholder="name@company.com"
            />
          </label>

          <label className="block text-sm font-medium text-[#20221F]">
            Password
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 outline-none focus:border-[#8DAA22]"
              placeholder="Your password"
            />
          </label>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#20221F] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#8DAA22] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#85877F]">
          Secure access to your MAETHOR workspace.
        </p>
      </div>
    </main>
  );
}
