# Reusable Website Starter Template

Professional Next.js + React + TypeScript + Tailwind CSS starter built for fast client delivery without redesigning core UI structure.

## Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- MDX content pages
- Framer Motion animations

## Project Structure

```text
app/
components/
	common/
	layout/
	products/
	sections/
	ui/
content/
data/
hooks/
lib/
locales/
public/
	images/
		hero/
		products/
		logo/
		icons/
styles/
types/
```

## Run Locally

```bash
npm install
npm run dev
```

## Core Configuration Files

- `data/site.ts`: brand, contact, social links, nav labels, CTA texts, assets, SEO defaults
- `data/products.ts`: product catalog rendered by mapping
- `locales/tr.ts` and `locales/en.ts`: all visible localized text
- `app/globals.css`: global design tokens and theme variables

## Changing Colors

Edit only CSS variables in `app/globals.css`:

- `--primary`
- `--secondary`
- `--accent`
- `--background`
- `--surface`
- `--text`
- `--muted`
- `--border`

Tailwind is configured to consume these variables via `tailwind.config.js`.

## Changing Logo

1. Replace files in `public/images/logo/`.
2. Update paths in `data/site.ts` under `assets.logo` if needed.

## Changing Hero Images

1. Replace files in `public/images/hero/`.
2. Update `data/site.ts` under:
   - `assets.hero.main`
   - `assets.hero.slides`
   - `assets.homeCategories`

## Adding / Editing Products

Edit `data/products.ts`.

Each product supports:

- `id`
- `title`
- `description`
- `category`
- `desktopImage`
- `mobileImage`
- `price` (optional)
- `featured`
- `slug`
- `alt`

Product pages and cards automatically render by mapping this array.

## Changing Contact and Social Info

Edit only `data/site.ts`:

- `contact.email`
- `contact.phone`
- `contact.whatsappUrl`
- `contact.instagramUrl`
- `contact.facebookUrl`
- `contact.address`

## Localization (Adding Languages)

Current languages:

- `locales/tr.ts`
- `locales/en.ts`

To add a new language:

1. Add new locale file in `locales/`.
2. Extend language union in `locales/types.ts`.
3. Register locale in `components/LanguageProvider.tsx`.
4. Add language option where switchers are rendered.

## SEO Configuration

Global SEO is centralized in `data/site.ts` under `seo.global`.

Reusable metadata builder:

- `lib/seo.ts`

Per-page metadata should use `buildPageMetadata(...)` to keep canonical, OG, and Twitter values consistent.

## Theme Architecture

Light mode is active by default.
Dark mode tokens are prepared in `app/globals.css` with `[data-theme="dark"]` and can be enabled later without redesign.

## Build and Quality Checks

```bash
npm run lint
npm run build
```

## Deployment

### Vercel

1. Push repository to Git provider.
2. Import project in Vercel.
3. Build command: `npm run build`
4. Start command: `npm run start`

### Any Node Host

```bash
npm install
npm run build
npm run start
```

## Client Handover Checklist

For a new client website, update:

1. `data/site.ts`
2. `data/products.ts`
3. `locales/*.ts`
4. `public/images/logo/*`
5. `public/images/hero/*`
6. `public/images/products/*`
7. Color tokens in `app/globals.css`

UI structure, responsiveness, spacing, and animation system remain intact.
