
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const supabase = createClient();
export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F7F2] px-6">
      <div className="w-full max-w-md rounded-2xl border border-[#E4E5DD] bg-white p-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
          MAETHOR ADMIN
        </p>

        <h1 className="text-3xl font-semibold text-[#20221F]">
          Welcome back.
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#686B64]">
          Sign in to manage your workspace.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <label className="block text-sm font-medium">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 outline-none focus:border-[#8DAA22]"
              placeholder="Your admin email"
            />
          </label>

          <label className="block text-sm font-medium">
            Password
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 outline-none focus:border-[#8DAA22]"
              placeholder="Your password"
            />
          </label>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#20221F] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#8DAA22] disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </main>
  );
}
