
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ContentManager from "@/components/admin/ContentManager";
import AdminSignOut from "@/components/admin/AdminSignOut";

const configs: Record<
  string,
  {
    title: string;
    fields: {
      key: string;
      label: string;
      type?: string;
      required?: boolean;
    }[];
  }
> = {
  projects: {
    title: "Projects",
    fields: [
      { key: "title", label: "Project title", required: true },
      { key: "slug", label: "URL slug", required: true },
      { key: "client", label: "Client" },
      { key: "category", label: "Category" },
      { key: "summary", label: "Short summary", type: "textarea" },
      { key: "description", label: "Description", type: "textarea" },

      { key: "cover_image", label: "Project Preview — Cover Image" },
      { key: "interface_01", label: "Interface 01" },
      { key: "interface_02", label: "Interface 02" },
      { key: "gallery", label: "Additional Gallery Images" },

      { key: "live_url", label: "Live website URL", type: "url" },

      { key: "intro", label: "Case study introduction", type: "textarea" },
      { key: "location", label: "Client location" },
      { key: "delivered", label: "Delivery date / year" },

      { key: "services", label: "Services (comma separated)", type: "tags" },
      { key: "stack", label: "Tech stack (comma separated)", type: "tags" },

      { key: "challenge", label: "The challenge", type: "textarea" },
      {
        key: "challenge_points",
        label: "Challenge points (JSON)",
        type: "json",
      },
      { key: "solution", label: "The approach / solution", type: "textarea" },
      { key: "impact", label: "The outcome / impact", type: "textarea" },
      {
        key: "process",
        label: "Project process steps (JSON)",
        type: "json",
      },

      { key: "featured", label: "Featured", type: "checkbox" },
      { key: "published", label: "Published", type: "checkbox" },
    ],
  },

  services: {
    title: "Services",
    fields: [
      { key: "title", label: "Service title", required: true },
      { key: "slug", label: "URL slug", required: true },
      { key: "category", label: "Category" },
      { key: "short_description", label: "Short description", type: "textarea" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "featured", label: "Featured", type: "checkbox" },
      { key: "published", label: "Published", type: "checkbox" },
    ],
  },

  testimonials: {
    title: "Testimonials",
    fields: [
      { key: "client_name", label: "Client name", required: true },
      { key: "company", label: "Company" },
      { key: "quote", label: "Testimonial", type: "textarea", required: true },
      { key: "avatar_url", label: "Avatar URL" },
      { key: "published", label: "Published", type: "checkbox" },
    ],
  },

  blog_posts: {
    title: "Blog posts",
    fields: [
      { key: "title", label: "Article title", required: true },
      { key: "slug", label: "URL slug", required: true },
      { key: "excerpt", label: "Excerpt", type: "textarea" },
      { key: "content", label: "Article content", type: "textarea" },
      { key: "cover_image", label: "Cover image URL" },
      { key: "author", label: "Author" },
      { key: "category", label: "Category" },
      { key: "published", label: "Published", type: "checkbox" },
    ],
  },

  enquiries: {
    title: "Enquiries",
    fields: [{ key: "status", label: "Status" }],
  },
};

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const config = configs[section];

  if (!config) notFound();

  const supabase = await createClient();

  if (!supabase) redirect("/admin/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    redirect("/admin/login");
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="brand">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>
            webdro<span className="brand-dot">.</span>
          </span>
        </Link>

        <span className="eyebrow">WORKSPACE</span>

        <Link href="/admin" className="admin-side-link">
          ← Overview
        </Link>
        <Link href="/admin/projects" className="admin-side-link">
          Projects
        </Link>
        <Link href="/admin/services" className="admin-side-link">
          Services
        </Link>
        <Link href="/admin/testimonials" className="admin-side-link">
          Testimonials
        </Link>
        <Link href="/admin/blog_posts" className="admin-side-link">
          Blog posts
        </Link>
        <Link href="/admin/enquiries" className="admin-side-link">
          Enquiries
        </Link>

        <div className="admin-sidebar-bottom">
          <AdminSignOut />
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <span>WEBDRO / ADMIN / {section.toUpperCase()}</span>
          <span>{user.email}</span>
        </div>

        <div className="admin-content">
          <ContentManager
            table={section}
            title={config.title}
            fields={config.fields}
          />
        </div>
      </main>
    </div>
  );
}
