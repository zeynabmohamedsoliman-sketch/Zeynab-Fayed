
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

export default function AdminGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    async function checkAdmin() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user || data.user.email !== "maethor4ai@gmail.com") {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      setChecking(false);
    }

    checkAdmin();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!session?.user || session.user.email !== "maethor4ai@gmail.com") {
          router.replace("/admin/login");
        }
      }
    );

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, [router]);

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F7F2]">
        <p className="text-sm text-[#686B64]">Verifying access...</p>
      </main>
    );
  }

  return <>{children}</>;
}
