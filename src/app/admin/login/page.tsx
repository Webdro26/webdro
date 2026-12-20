"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.push("/admin"); router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in. Check your Supabase setup.");
    } finally { setBusy(false); }
  }

  return <main className="admin-login-wrap"><form className="admin-login" onSubmit={submit}><Link href="/" className="brand"><span className="brand-mark">&lt;/&gt;</span><span>webdro<span className="brand-dot">.</span></span></Link><span className="eyebrow">PRIVATE WORKSPACE</span><h1>Welcome<br/><em>back.</em></h1><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>{error && <p className="form-error">{error}</p>}<button className="button button-dark" disabled={busy}>{busy ? "Signing in..." : "Sign in to dashboard"}</button><p className="form-note">Admin access is managed through Supabase Auth.</p></form></main>;
}
