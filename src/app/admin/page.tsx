import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, FolderKanban, Layers3, MessageSquare, Newspaper, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import AdminSignOut from "@/components/admin/AdminSignOut";

export default async function AdminPage() {
  const supabase = await createClient();
  if (!supabase) return <div className="admin-message"><h1>Connect Supabase</h1><p>Add your Supabase URL and anon key to .env.local, run the migration and create an admin user.</p><Link href="/admin/login">Go to login</Link></div>;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: profile } = await supabase.from("profiles").select("role,full_name").eq("id", user.id).single();
  if (profile?.role !== "admin") return <div className="admin-message"><h1>Admin access required</h1><p>This account is not assigned the admin role. Promote it in Supabase using the setup instructions.</p><AdminSignOut/></div>;

  const sections = [
    { title: "Projects", href: "/admin/projects", icon: FolderKanban, desc: "Manage portfolio case studies" },
    { title: "Services", href: "/admin/services", icon: Layers3, desc: "Edit your service offering" },
    { title: "Testimonials", href: "/admin/testimonials", icon: MessageSquare, desc: "Manage client feedback" },
    { title: "Blog posts", href: "/admin/blog_posts", icon: Newspaper, desc: "Publish insights and articles" },
    { title: "Enquiries", href: "/admin/enquiries", icon: MessageSquare, desc: "Review incoming leads" }
  ];
  const { count: enquiryCount } = await supabase.from("enquiries").select("*", { count: "exact", head: true });
  const { count: projectCount } = await supabase.from("projects").select("*", { count: "exact", head: true });
  return <div className="admin-shell"><aside className="admin-sidebar"><Link href="/" className="brand"><span className="brand-mark">&lt;/&gt;</span><span>webdro<span className="brand-dot">.</span></span></Link><span className="eyebrow">WORKSPACE</span><Link href="/admin" className="admin-side-link active">Overview</Link>{sections.map(s=><Link href={s.href} className="admin-side-link" key={s.href}><s.icon size={17}/>{s.title}</Link>)}<div className="admin-sidebar-bottom"><Link href="/" className="admin-side-link">View website <ArrowUpRight size={15}/></Link><AdminSignOut/></div></aside><main className="admin-main"><div className="admin-topbar"><span>WEBDRO / ADMIN</span><span>{user.email}</span></div><div className="admin-content"><span className="eyebrow">OVERVIEW</span><h1>Good to see you{profile?.full_name ? `, ${profile.full_name}` : ""}.</h1>  <p className="admin-subtitle">Here&apos;s what&apos;s happening across your website.</p><div className="admin-stats"><div><span>PROJECTS</span><strong>{projectCount ?? "—"}</strong></div><div><span>ENQUIRIES</span><strong>{enquiryCount ?? "—"}</strong></div><div><span>STATUS</span><strong className="admin-live">Live CMS</strong></div></div><h2>Manage your website</h2><div className="admin-module-grid">{sections.map(s=><Link href={s.href} className="admin-module" key={s.href}><s.icon size={22}/><h3>{s.title}</h3><p>{s.desc}</p><ArrowUpRight size={17}/></Link>)}</div></div></main></div>;
}
