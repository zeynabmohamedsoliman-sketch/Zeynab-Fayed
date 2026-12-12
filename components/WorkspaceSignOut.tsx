"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function WorkspaceSignOut() {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/workspace/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleSignOut}
      className="rounded-full border border-[#E4E5DD] px-4 py-2 text-sm text-[#686B64] hover:border-[#8DAA22] hover:text-[#20221F]"
    >
      Sign out
    </button>
  );
}
