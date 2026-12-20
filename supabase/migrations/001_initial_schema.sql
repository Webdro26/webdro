create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'editor' check (role in ('admin','editor')),
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text,
  short_description text,
  description text,
  icon text,
  featured boolean not null default false,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  client text,
  category text,
  summary text,
  description text,
  cover_image text,
  gallery jsonb not null default '[]'::jsonb,
  services text[] not null default '{}',
  live_url text,
  featured boolean not null default false,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  company text,
  quote text not null,
  avatar_url text,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  cover_image text,
  author text default 'Webdro',
  category text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  company text,
  service text,
  budget text,
  message text not null,
  status text not null default 'new' check (status in ('new','contacted','qualified','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.industries (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  description text,
  image_url text,
  published boolean not null default false,
  sort_order integer not null default 0
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  page_slug text default 'general',
  published boolean not null default false,
  sort_order integer not null default 0
);

create table if not exists public.navigation_items (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  href text not null,
  sort_order integer not null default 0,
  visible boolean not null default true
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity text,
  entity_id text,
  created_at timestamptz not null default now()
);

-- Helper function: only explicitly promoted profiles can manage CMS records.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_posts enable row level security;
alter table public.enquiries enable row level security;
alter table public.industries enable row level security;
alter table public.faqs enable row level security;
alter table public.navigation_items enable row level security;
alter table public.activity_logs enable row level security;

create policy "profiles self or admin read" on public.profiles
for select using (auth.uid() = id or public.is_admin());
create policy "admins manage profiles" on public.profiles
for all using (public.is_admin()) with check (public.is_admin());

create policy "public read settings" on public.site_settings
for select using (true);
create policy "admins manage settings" on public.site_settings
for all using (public.is_admin()) with check (public.is_admin());

create policy "public read published services" on public.services
for select using (published = true or public.is_admin());
create policy "admins manage services" on public.services
for all using (public.is_admin()) with check (public.is_admin());

create policy "public read published projects" on public.projects
for select using (published = true or public.is_admin());
create policy "admins manage projects" on public.projects
for all using (public.is_admin()) with check (public.is_admin());

create policy "public read published testimonials" on public.testimonials
for select using (published = true or public.is_admin());
create policy "admins manage testimonials" on public.testimonials
for all using (public.is_admin()) with check (public.is_admin());

create policy "public read published blogs" on public.blog_posts
for select using (published = true or public.is_admin());
create policy "admins manage blogs" on public.blog_posts
for all using (public.is_admin()) with check (public.is_admin());

create policy "public read published industries" on public.industries
for select using (published = true or public.is_admin());
create policy "admins manage industries" on public.industries
for all using (public.is_admin()) with check (public.is_admin());

create policy "public read published faqs" on public.faqs
for select using (published = true or public.is_admin());
create policy "admins manage faqs" on public.faqs
for all using (public.is_admin()) with check (public.is_admin());

create policy "public read visible navigation" on public.navigation_items
for select using (visible = true or public.is_admin());
create policy "admins manage navigation" on public.navigation_items
for all using (public.is_admin()) with check (public.is_admin());

-- Anonymous visitors may submit an enquiry, but cannot read or modify enquiries.
create policy "public submit enquiry" on public.enquiries
for insert with check (true);
create policy "admins read enquiries" on public.enquiries
for select using (public.is_admin());
create policy "admins update enquiries" on public.enquiries
for update using (public.is_admin()) with check (public.is_admin());
create policy "admins delete enquiries" on public.enquiries
for delete using (public.is_admin());

create policy "admins manage activity logs" on public.activity_logs
for all using (public.is_admin()) with check (public.is_admin());

-- Starter navigation
insert into public.navigation_items (label, href, sort_order, visible) values
('Services','/services',1,true),
('Work','/work',2,true),
('About','/about',3,true),
('Insights','/blog',4,true)
on conflict do nothing;
