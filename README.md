# Haelka

Production codebase for [haelkadesign.com](https://haelkadesign.com) — a bilingual (TR/EN) e-commerce marketing site for a porcelain/design brand, built with the Next.js App Router. Includes a product catalog backed by Supabase, a newsletter signup integrated with Brevo, and a session-protected admin panel for managing products.

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, Framer Motion for animation
- **Content:** MDX for long-form pages, custom i18n (`locales/tr.ts`, `locales/en.ts`)
- **Data:** Supabase (Postgres) for the product catalog, with a static fallback dataset (`data/products.ts`) when Supabase isn't configured
- **Email:** Brevo (Sendinblue) transactional API for newsletter signups
- **Auth:** Cookie-based admin session, signed with HMAC-SHA256 (Web Crypto), no external auth provider

## Project Structure

```text
app/            Routes (App Router), including /admin
components/     UI, layout, section, and product components
data/           Site config, contact info, product fallback data
hooks/          Custom React hooks
lib/            Server-only integrations (Supabase, Brevo, admin session, audit log)
locales/        TR/EN copy
public/         Static assets and images
scripts/        One-off maintenance scripts (e.g. seeding product images)
supabase/       SQL schema and migrations
styles/         Global styles
types/          Shared TypeScript types
```

## Getting Started

```bash
npm install
cp .env.local.example .env.local   # then fill in real values, see below
npm run dev
```

The app runs at `http://localhost:3000`. Without Supabase/Brevo configured, the product catalog falls back to static data and the newsletter form/admin panel are disabled — the site still runs.

### Environment Variables

Copy `.env.local.example` to `.env.local` and fill in real values. `.env.local` is gitignored and must never be committed.

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL (Project Settings → API) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service-role key, used server-side only |
| `BREVO_API_KEY` | Brevo transactional API key, used for newsletter signups |
| `BREVO_LIST_ID` | Numeric ID of the Brevo contact list to subscribe to |
| `ADMIN_USERNAME` | Username for `/admin` login |
| `ADMIN_PASSWORD` | Password for `/admin` login |
| `ADMIN_SESSION_SECRET` | Random secret used to sign the admin session cookie |

### Database Setup (optional, for local Supabase development)

Run `supabase/schema.sql` and the migrations in `supabase/migrations/` (in order) in the Supabase SQL editor to create the `products` table and seed it.

## Scripts

```bash
npm run dev             # start dev server
npm run build            # production build
npm run start             # start production server
npm run lint               # ESLint
npm run typecheck           # TypeScript, no emit
npm run seed:product-images # one-time: seed product_images table from data/products.ts
```

## Notes on Architecture

- **Localization:** all visible copy lives in `locales/tr.ts` and `locales/en.ts`; see `components/LanguageProvider.tsx` for how locales are registered.
- **SEO:** centralized in `data/site.ts` under `seo.global`, with a shared `buildPageMetadata()` helper in `lib/seo.ts`.
- **Admin auth:** every `/admin/*` page is gated by `middleware.ts`; Server Actions additionally call `requireAdminSession()` directly since they don't inherit middleware guarantees.
- **Theming:** design tokens (colors, spacing) are CSS variables in `app/globals.css`; dark mode tokens are prepared but inactive by default.

## License

Private project, shared publicly for portfolio purposes. Not licensed for reuse.
