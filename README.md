# Webdro V2

A premium digital-agency website starter built with Next.js App Router, TypeScript, GSAP, Lenis and Supabase.

## 1. Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project (needed for real admin authentication, CMS data and enquiry storage)

## 2. Install and run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The public site has local demonstration content and can be previewed before Supabase is configured. Admin login and database-backed features require valid Supabase credentials.

## 3. Supabase setup

1. Create a Supabase project.
2. Copy the Project URL and anon/public key into `.env.local`.
3. Open the Supabase SQL Editor.
4. Run `supabase/migrations/001_initial_schema.sql`.
5. In Authentication > Users, create your Webdro admin user.
6. In SQL Editor, grant that user the admin role:

```sql
insert into public.profiles (id, full_name, role)
select id, 'Webdro Admin', 'admin'
from auth.users
where email = 'YOUR_ADMIN_EMAIL'
on conflict (id) do update set role = 'admin';
```

Do not expose the service-role key in browser code. The application uses Supabase Auth and Row Level Security.

## 4. Admin

Visit `/admin/login`. Sign in with the admin user created in Supabase.

Admin sections include overview, projects, services, testimonials, blog posts and enquiries. CMS sections use the Supabase tables defined in the migration. The first admin account must be explicitly granted the `admin` role.

## 5. Before production

- Replace demo portfolio entries and copy with verified Webdro project information.
- Replace demo image URLs with approved Webdro photography / Cloudinary assets.
- Configure your production domain in `NEXT_PUBLIC_SITE_URL`.
- Configure Supabase Auth redirect URLs for localhost and production.
- Add an email provider (Resend, Postmark, etc.) if enquiry notification emails are required.
- Add analytics and cookie/privacy disclosures appropriate to your deployment.
- Run `npm run build` and test all routes on mobile and desktop.
- Deploy to Vercel and connect the domain only after acceptance testing.

## 6. Important notes

This ZIP is a complete, editable project foundation with working public pages, motion components, Supabase schema, authentication flow and CMS management screens. Real production data, email delivery, Cloudinary upload credentials, final copy, legal text and client-approved project assets must be configured by Webdro before launch. It does not contain Fraxbit's proprietary source code, text or media.
