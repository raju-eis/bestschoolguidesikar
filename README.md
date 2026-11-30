# BestSchoolGuideSikar

School directory and comparison site for parents in Sikar, Rajasthan. Built with Next.js 16 (App Router, TypeScript). Every page is statically generated.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # production build
npm run start   # serve the production build
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used for metadata, sitemap, robots and JSON-LD. Defaults to `https://bestschoolguidesikar.com`. |
| `GOOGLE_SITE_VERIFICATION` | Optional. Google Search Console HTML-tag token, rendered as `<meta name="google-site-verification">` when set. |

## Project layout

- `lib/data.ts`: school and blog data (typed port of the original `schools-data.js`), slugs and helpers.
- `lib/site.ts`: `SITE_URL`, shared page metadata and JSON-LD helpers.
- `app/`: routes: `/`, `/schools`, `/school/[slug]`, `/compare`, `/blogs`, `/blogs/[id]`, `/top-10-schools-in-sikar`, `/best-school-in-sikar`, `/about`, plus `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.svg` and `not-found.tsx`.
- `proxy.ts`: 301 redirects for legacy query-string URLs (`/school.html?id=`, `/article.html?id=`, `/school-detail?id=`).
- `next.config.ts`: permanent redirects for legacy `.html` paths and old profile slugs.
- `public/schools/`: campus images.

To edit a school, change its entry in `lib/data.ts`. The profile URL is derived from the school name, so renaming a school changes its URL. Add a redirect in `next.config.ts` when that happens.

## Deploy

Vercel is recommended: import the repository, set the environment variables and deploy. The legacy redirects in `next.config.ts` and `proxy.ts` need a Node.js or Vercel host. A static export (`output: 'export'`) would drop them.

## After launch: SEO checklist

1. Add the domain as a property in [Google Search Console](https://search.google.com/search-console). Verify it with DNS, or set `GOOGLE_SITE_VERIFICATION` and redeploy.
2. Submit `https://bestschoolguidesikar.com/sitemap.xml` under **Sitemaps**.
3. Use **URL Inspection** to request indexing for the home page, `/schools`, `/top-10-schools-in-sikar` and `/best-school-in-sikar`.
4. Check the Page indexing and Enhancements reports (breadcrumbs, structured data) after a few days.
