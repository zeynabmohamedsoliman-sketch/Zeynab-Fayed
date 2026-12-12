"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ClientSignOut() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError("Could not sign out. Please try again.");
      setLoading(false);
      return;
    }

    router.replace("/workspace/login");
    router.refresh();
  }

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6">
      <h2 className="text-xl font-semibold">Sign out</h2>
      <p className="mt-2 text-sm text-gray-600">
        Sign out of your MAETHOR account securely.
      </p>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <button
        type="button"
        onClick={handleSignOut}
        disabled={loading}
        className="mt-4 rounded-xl bg-[#20221F] px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Signing out..." : "Sign out"}
      </button>
    </div>
  );
}
