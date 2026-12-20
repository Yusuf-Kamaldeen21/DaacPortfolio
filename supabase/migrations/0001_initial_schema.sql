-- =========================================================================
-- DAAC DATA CONSULT — Production PostgreSQL Schema (Supabase)
-- Includes: Tables, Enums, Indexes, RLS Policies, Triggers & Storage Buckets
-- Supports NDPA-aligned privacy, RBAC, CMS, Booking & Client Portal
-- =========================================================================

create extension if not exists "pgcrypto";

-- -------------------------------------------------------------------------
-- ENUMS
-- -------------------------------------------------------------------------
create type public.user_role as enum (
  'super_admin',
  'admin',
  'content_editor',
  'consultant',
  'client'
);

create type public.approval_status as enum (
  'draft',
  'pending_approval',
  'published',
  'archived'
);

create type public.consultation_status as enum (
  'pending',
  'approved',
  'rescheduled',
  'declined',
  'completed'
);

create type public.enquiry_status as enum (
  'unread',
  'read',
  'responded',
  'archived'
);

-- -------------------------------------------------------------------------
-- HELPER FUNCTIONS (RBAC)
-- -------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- Profiles table linked to auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null,
  role public.user_role not null default 'client',
  organization text default '',
  active boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create or replace function public.current_user_role()
returns public.user_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid() and active = true;
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and active = true
      and role in ('super_admin', 'admin', 'content_editor', 'consultant')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and active = true
      and role in ('super_admin', 'admin')
  );
$$;

-- -------------------------------------------------------------------------
-- SITE SETTINGS & CORPORATE PROFILE (Single-Row Config Tables)
-- -------------------------------------------------------------------------
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  organization_name text not null default 'DAAC DATA CONSULT',
  tagline text not null default 'Transforming Data into Strategic Decisions.',
  managing_director text not null default 'Alex Aliyu',
  primary_phone text not null default '08027396383',
  alternative_phone text default '08061793210',
  email text not null default 'daacdataconsult@gmail.com',
  website text not null default 'https://www.daacdataconsult.com.ng',
  address text not null default 'No. 23 Hadeija Road, CBN Quarters, Kano State, Nigeria.',
  logo_url text,
  company_profile_pdf_url text,
  primary_color text not null default '#07154D',
  secondary_color text not null default '#F5B51B',
  accent_color text not null default '#EF7435',
  business_hours text default 'Monday – Friday, 8:30 AM – 5:00 PM WAT (to be confirmed)',
  whatsapp_number text default '',
  whatsapp_confirmed boolean not null default false,
  office_map_confirmed boolean not null default false,
  office_latitude numeric(10, 7),
  office_longitude numeric(10, 7),
  social_links jsonb not null default '{}'::jsonb,
  seo_title text,
  seo_description text,
  google_analytics_id text,
  email_notifications_enabled boolean not null default true,
  admin_notification_email text default 'daacdataconsult@gmail.com',
  enable_client_portal boolean not null default true,
  data_retention_days int not null default 730,
  homepage_content jsonb not null default '{}'::jsonb,
  corporate_profile jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default timezone('utc', now())
);

-- -------------------------------------------------------------------------
-- CMS TABLES
-- -------------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_description text not null,
  purpose text not null,
  methodology jsonb not null default '[]'::jsonb,
  deliverables jsonb not null default '[]'::jsonb,
  benefits jsonb not null default '[]'::jsonb,
  icon text not null default 'BarChart3',
  featured boolean not null default false,
  display_order int not null default 0,
  status public.approval_status not null default 'pending_approval',
  verified boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.industries (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  icon text not null default 'Building2',
  summary text not null,
  challenges jsonb not null default '[]'::jsonb,
  solutions jsonb not null default '[]'::jsonb,
  relevant_services jsonb not null default '[]'::jsonb,
  display_order int not null default 0,
  status public.approval_status not null default 'pending_approval',
  verified boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  industry text not null,
  service_category text not null,
  year int not null,
  project_type text not null,
  client_name text default '',
  anonymized boolean not null default true,
  overview text not null,
  executive_summary text default '',
  background text default '',
  challenges jsonb not null default '[]'::jsonb,
  objectives jsonb not null default '[]'::jsonb,
  methodology jsonb not null default '[]'::jsonb,
  tools_used jsonb not null default '[]'::jsonb,
  solutions_delivered jsonb not null default '[]'::jsonb,
  outcomes jsonb not null default '[]'::jsonb,
  recommendations jsonb not null default '[]'::jsonb,
  image_url text,
  featured boolean not null default false,
  status public.approval_status not null default 'draft',
  verified boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  department text default 'Consultancy',
  is_leadership boolean not null default false,
  photo_url text,
  bio text default '',
  qualifications jsonb not null default '[]'::jsonb,
  certifications jsonb not null default '[]'::jsonb,
  expertise jsonb not null default '[]'::jsonb,
  experience_summary text default '',
  achievements jsonb not null default '[]'::jsonb,
  linkedin_url text default '',
  email text default '',
  phone text default '',
  display_order int not null default 0,
  status public.approval_status not null default 'pending_approval',
  verified boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  excerpt text not null,
  content text not null,
  author_id uuid references public.team_members(id) on delete set null,
  author_name text not null,
  author_role text default '',
  cover_image_url text,
  resource_file_url text,
  resource_file_name text,
  reading_time_minutes int not null default 4,
  featured boolean not null default false,
  tags jsonb not null default '[]'::jsonb,
  status public.approval_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  description text not null,
  file_url text not null,
  file_name text not null,
  file_size text default '',
  download_count int not null default 0,
  status public.approval_status not null default 'draft',
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.impact_metrics (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value text not null,
  suffix text default '',
  description text default '',
  display_order int not null default 0,
  verified boolean not null default false,
  show_on_public boolean not null default false,
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  role text default '',
  organization text default '',
  quote text not null,
  anonymized boolean not null default false,
  verified boolean not null default false,
  status public.approval_status not null default 'draft',
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sector text default '',
  logo_url text,
  website_url text default '',
  verified boolean not null default false,
  status public.approval_status not null default 'draft',
  display_order int not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

-- -------------------------------------------------------------------------
-- CONSULTATION BOOKINGS, ENQUIRIES & NEWSLETTER
-- -------------------------------------------------------------------------
create table if not exists public.consultations (
  id uuid primary key default gen_random_uuid(),
  reference_number text unique not null,
  full_name text not null,
  organization_name text default '',
  email text not null,
  phone text not null,
  service_id uuid references public.services(id) on delete set null,
  service_name text not null,
  preferred_date date not null,
  preferred_time text not null,
  consultation_type text not null check (consultation_type in ('virtual', 'physical')),
  project_description text not null,
  estimated_budget text default '',
  attachment_url text,
  attachment_name text,
  privacy_consent boolean not null default false check (privacy_consent = true),
  status public.consultation_status not null default 'pending',
  internal_notes text default '',
  assigned_to uuid references public.profiles(id) on delete set null,
  rescheduled_date date,
  rescheduled_time text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  organization text default '',
  email text not null,
  phone text default '',
  subject text not null,
  message text not null,
  privacy_consent boolean not null default false check (privacy_consent = true),
  status public.enquiry_status not null default 'unread',
  response_note text default '',
  responded_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text default '',
  consent_given boolean not null default false check (consent_given = true),
  subscribed_at timestamptz not null default timezone('utc', now())
);

-- -------------------------------------------------------------------------
-- MEDIA ASSETS & AUDIT LOGS
-- -------------------------------------------------------------------------
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  original_name text not null,
  mime_type text not null,
  size_bytes bigint not null,
  url text not null,
  category text not null default 'general',
  uploaded_by text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  actor_email text not null,
  actor_role text not null,
  action text not null,
  entity_type text not null,
  entity_id text default '',
  details text default '',
  created_at timestamptz not null default timezone('utc', now())
);

-- -------------------------------------------------------------------------
-- OPTIONAL CLIENT PORTAL TABLES
-- -------------------------------------------------------------------------
create table if not exists public.client_projects (
  id uuid primary key default gen_random_uuid(),
  client_user_id uuid references public.profiles(id) on delete set null,
  client_email text not null,
  client_organization text not null,
  title text not null,
  service_category text not null,
  assigned_consultant text not null,
  progress_percent int not null default 0 check (progress_percent between 0 and 100),
  status text not null default 'scoping' check (status in ('scoping', 'active', 'review', 'completed')),
  start_date date not null,
  target_end_date date not null,
  milestones jsonb not null default '[]'::jsonb,
  documents jsonb not null default '[]'::jsonb,
  messages jsonb not null default '[]'::jsonb,
  invoices jsonb not null default '[]'::jsonb,
  feedback text default '',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- -------------------------------------------------------------------------
-- INDEXES
-- -------------------------------------------------------------------------
create index if not exists idx_services_status_order on public.services(status, display_order);
create index if not exists idx_projects_filters on public.projects(status, verified, industry, service_category, year);
create index if not exists idx_articles_status_cat on public.articles(status, category, published_at desc);
create index if not exists idx_consultations_status_date on public.consultations(status, preferred_date desc);
create index if not exists idx_enquiries_status on public.contact_enquiries(status, created_at desc);
create index if not exists idx_activity_logs_created on public.activity_logs(created_at desc);
create index if not exists idx_client_projects_owner on public.client_projects(client_user_id, client_email);

-- -------------------------------------------------------------------------
-- UPDATED_AT TRIGGERS
-- -------------------------------------------------------------------------
create trigger trg_profiles_updated before update on public.profiles for each row execute function public.handle_updated_at();
create trigger trg_settings_updated before update on public.site_settings for each row execute function public.handle_updated_at();
create trigger trg_services_updated before update on public.services for each row execute function public.handle_updated_at();
create trigger trg_industries_updated before update on public.industries for each row execute function public.handle_updated_at();
create trigger trg_projects_updated before update on public.projects for each row execute function public.handle_updated_at();
create trigger trg_team_updated before update on public.team_members for each row execute function public.handle_updated_at();
create trigger trg_articles_updated before update on public.articles for each row execute function public.handle_updated_at();
create trigger trg_consultations_updated before update on public.consultations for each row execute function public.handle_updated_at();
create trigger trg_client_projects_updated before update on public.client_projects for each row execute function public.handle_updated_at();

-- -------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS)
-- -------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.industries enable row level security;
alter table public.projects enable row level security;
alter table public.team_members enable row level security;
alter table public.articles enable row level security;
alter table public.resources enable row level security;
alter table public.impact_metrics enable row level security;
alter table public.testimonials enable row level security;
alter table public.partners enable row level security;
alter table public.consultations enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.media_assets enable row level security;
alter table public.activity_logs enable row level security;
alter table public.client_projects enable row level security;

-- Public read policies (only verified/published records where applicable)
create policy "Public read site settings" on public.site_settings for select using (true);
create policy "Public read published services" on public.services for select using (status = 'published');
create policy "Public read published industries" on public.industries for select using (status = 'published');
create policy "Public read verified published projects" on public.projects for select using (status = 'published' and verified = true);
create policy "Public read published team" on public.team_members for select using (status = 'published');
create policy "Public read published articles" on public.articles for select using (status = 'published');
create policy "Public read published resources" on public.resources for select using (status = 'published');
create policy "Public read verified metrics" on public.impact_metrics for select using (verified = true and show_on_public = true);
create policy "Public read verified testimonials" on public.testimonials for select using (status = 'published' and verified = true);
create policy "Public read verified partners" on public.partners for select using (status = 'published' and verified = true);

-- Public form submissions (insert only, validated server-side)
create policy "Public submit consultation" on public.consultations for insert with check (privacy_consent = true);
create policy "Public submit enquiry" on public.contact_enquiries for insert with check (privacy_consent = true);
create policy "Public subscribe newsletter" on public.newsletter_subscribers for insert with check (consent_given = true);

-- Staff management policies
create policy "Staff manage services" on public.services for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage industries" on public.industries for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage projects" on public.projects for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage team" on public.team_members for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage articles" on public.articles for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage resources" on public.resources for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage metrics" on public.impact_metrics for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage testimonials" on public.testimonials for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage partners" on public.partners for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage consultations" on public.consultations for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage enquiries" on public.contact_enquiries for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff manage media" on public.media_assets for all using (public.is_staff()) with check (public.is_staff());
create policy "Staff read newsletter" on public.newsletter_subscribers for select using (public.is_admin());

-- Admin-only settings, profiles & logs
create policy "Admin update site settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "Users read own profile" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "Admin manage profiles" on public.profiles for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin read activity logs" on public.activity_logs for select using (public.is_admin());
create policy "Staff insert activity logs" on public.activity_logs for insert with check (public.is_staff());

-- Client portal isolation (each client accesses only their own records)
create policy "Client read own projects" on public.client_projects
  for select using (
    client_user_id = auth.uid()
    or lower(client_email) = lower(coalesce(auth.jwt()->>'email', ''))
    or public.is_staff()
  );
create policy "Staff manage client projects" on public.client_projects
  for all using (public.is_staff()) with check (public.is_staff());

-- -------------------------------------------------------------------------
-- STORAGE BUCKETS
-- -------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('public-media', 'public-media', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('private-documents', 'private-documents', false)
on conflict (id) do nothing;

create policy "Public view public-media" on storage.objects
  for select using (bucket_id = 'public-media');
create policy "Staff upload public-media" on storage.objects
  for insert with check (bucket_id = 'public-media' and public.is_staff());
create policy "Staff delete public-media" on storage.objects
  for delete using (bucket_id = 'public-media' and public.is_staff());

create policy "Staff access private-documents" on storage.objects
  for all using (bucket_id = 'private-documents' and public.is_staff())
  with check (bucket_id = 'private-documents' and public.is_staff());
