# DAAC Data Consult — Corporate Consultancy Portfolio Platform

Complete Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion, Recharts, and Supabase (PostgreSQL, Auth, Storage) web platform for **DAAC Data Consult**, Kano State, Nigeria.

> **Official Brand Logo**
> The official DAAC Data Consult sunburst + curved navy data-grid logo from your business card is vectorized in `public/brand/daac-logo.svg`, `public/brand/daac-logo-dark.svg`, `public/brand/daac-mark.svg`, and the favicon `src/app/icon.svg`. You can still upload a custom PNG/SVG override anytime inside **`/admin` → Site Settings → Official Organization Logo**.

---

## Key Features Included

### Public Website
- **Home (`/`)**: Hero with abstract analytical pipeline visual, Organization Introduction, 9 proposed Service cards, Why Choose DAAC (7 brand commitments), 5-Step Consultancy Process, conditional Impact Metrics / Featured Projects / Testimonials / Partners (hidden automatically until verified in `/admin`), and Final CTA.
- **About Us (`/about`)**: Corporate overview, company history placeholder, mission, vision, core values, leadership philosophy, methodology, objectives, excellence commitment, and downloadable PDF profile button (when uploaded).
- **Our Services (`/services` & `/services/[slug]`)**: Dedicated detail pages explaining purpose, methodology, potential deliverables and client benefits for all 9 proposed service lines.
- **Industries (`/industries`)**: 9 sector profiles with typical challenges and applicable solutions.
- **Projects & Case Studies (`/projects` & `/projects/[slug]`)**: Filterable by industry, service category, year and project type. Displays an honest confidentiality notice until verified projects are approved.
- **Our Team (`/team`)**: Leadership spotlight for **Alex Aliyu (Managing Director / CEO)** with zero fabricated degrees/certifications/history, plus a scalable directory managed in `/admin`.
- **Insights & Resources (`/insights` & `/insights/[slug]`)**: Search, category filtering, reading time, social sharing, related articles, downloadable resources and consent-recorded newsletter subscription.
- **Book a Consultation (`/book-consultation`)**: Full intake form with virtual/physical toggle, optional document upload (5 MB max, MIME-validated), unique reference number generation (`DAAC-YYYY-XXXXXX`), privacy consent, rate limiting, and Resend email notifications (or console dry-run logging). Appointments stay **Pending Approval** until reviewed.
- **Contact Us (`/contact`)**: Official Kano details, click-to-call, click-to-email, WhatsApp confirmation guard, interactive map pin guard, enquiry form and editable business hours.
- **Legal & SEO**: `/privacy` (NDPA-aligned), `/terms`, cookie preferences banner, custom 404 page, `sitemap.xml`, `robots.txt`, Open Graph tags and Organization JSON-LD schema.

### Administrative Dashboard (`/admin`)
- **Overview**: KPI totals, Recharts submission chart, recent activity feed.
- **Consultation Management**: Search, status filter, Approve / Reschedule / Complete / Decline, internal notes, CSV export (`/api/consultations/export`).
- **Enquiry Management**: Mark read / responded / archived.
- **CMS Modules**: Services, Projects & Case Studies (with `Verified` guard), Team (with photo upload), Insights/Articles, Impact Metrics (`Verified` & `Show on Public` guard), Media Library, Website Settings (Logo upload, brand details, WhatsApp/Map confirmation toggles), RBAC Users list & Activity Audit Logs.

### Modular Client Portal (`/portal`)
- Toggleable via Website Settings (`enableClientPortal`).
- Authenticated clients access **only their authorized engagements**, milestones, documents, invoices, consultant messaging, feedback and consultation requests.

---

## Dual-Mode Architecture (Instant Local Demo ↔ Production Supabase)

| Mode | Trigger | Persistence | Auth |
| --- | --- | --- | --- |
| **Local Demo Mode** | Supabase env vars blank | `.data/store.json` (+ in-memory fallback on read-only hosts) | HMAC-signed HttpOnly session cookie |
| **Production Mode** | `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY` set | Supabase PostgreSQL (`supabase/migrations/0001_initial_schema.sql`) + Storage | Supabase Auth + Row Level Security (RLS) |

---

## Quick Start (Local Development)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Update `DEMO_ADMIN_PASSWORD`, `DEMO_CLIENT_PASSWORD`, and `AUTH_SESSION_SECRET` with strong values.
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Visit:
   - Public site: `http://localhost:3000`
   - Admin console: `http://localhost:3000/admin` (default demo email: `admin@daacdataconsult.com.ng`)
   - Client portal: `http://localhost:3000/portal` (default demo email: `client@example.org`)

---

## Supabase Production Setup

1. Create a new Supabase project.
2. Run the SQL migration file `supabase/migrations/0001_initial_schema.sql` in the **SQL Editor**. This creates:
   - All tables, enums, indexes and `updated_at` triggers
   - Row Level Security (RLS) policies for public, staff, admin and isolated client access
   - `public-media` (public) and `private-documents` (private) Storage buckets
3. Create your first Super Admin user in **Supabase Auth → Users**, then insert/update a row in `public.profiles` with `role = 'super_admin'` and `active = true`.
4. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and server-only `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` (and Vercel Environment Variables).
5. Configure `RESEND_API_KEY` and `EMAIL_FROM` for live transactional emails.

---

## Vercel Deployment Checklist

1. Push repository to GitHub/GitLab and import into Vercel.
2. Add all variables from `.env.example` under **Project Settings → Environment Variables**.
3. Set `NEXT_PUBLIC_SITE_URL=https://www.daacdataconsult.com.ng`.
4. Deploy and verify custom domain DNS records (`www.daacdataconsult.com.ng`).

---

## Management Approval Checklist (Before Public Launch)

- [ ] Upload the exact extracted original logo from the official business card (`/admin` → Site Settings).
- [ ] Review & approve the 9 proposed Service categories (`/admin` → Services).
- [ ] Review & approve the proposed Mission, Vision, Core Values and Company History (`/about`).
- [ ] Upload Alex Aliyu's official portrait and verified qualifications, certifications, bio and LinkedIn URL (`/admin` → Team).
- [ ] Enter verified Impact Metrics before enabling `Verified & Visible Publicly` (`/admin` → Metrics & Proof).
- [ ] Add verified and client-approved (or anonymized) Case Studies (`/admin` → Projects & Cases).
- [ ] Confirm official WhatsApp Business number and Kano office map pin (`/admin` → Site Settings).
- [ ] Review and approve `/privacy` and `/terms` with legal counsel for NDPA 2023 compliance.
- [ ] Upload official Company Profile PDF when ready.

---

## Testing & Verification Commands

```bash
# Type check
npm run typecheck

# Production build
npm run build

# Start production server
npm run start
```

### Manual Flow Tests
1. **Consultation Booking**: Submit `/book-consultation` → verify unique `DAAC-YYYY-XXXXXX` reference number → confirm status shows **Pending Approval** (not confirmed) → sign in to `/admin` → Consultations → approve/reschedule/add note → click **Export CSV**.
2. **Contact Form**: Submit `/contact` → check `/admin` → Enquiries → mark read/responded.
3. **Logo Upload**: Upload a PNG/SVG in `/admin` → Site Settings → reload `/` and confirm the logo replaces the temporary mark.
4. **Honesty Guards**: Confirm unverified metrics, draft projects, empty testimonials and empty partner lists are NOT rendered on the public homepage.
5. **Client Portal Isolation**: Sign in to `/portal` as `client@example.org` → confirm only records owned by that email are visible.
