"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AdminSignOut() {
  const router = useRouter();
  async function signOut() {
    try { const supabase = createClient(); await supabase.auth.signOut(); } finally { router.push("/admin/login"); router.refresh(); }
  }
  return <button className="admin-side-link admin-logout" onClick={signOut}><LogOut size={16}/> Sign out</button>;
}
