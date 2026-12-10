# Optimization Notes

## Current Migration Risks

- Archive contains a large generated UI layer that would bloat the final bundle if ported directly.
- Most media in the archive is remote.
- Google Fonts are still loaded remotely and can be localized later in a dedicated performance pass.

## V1 Performance Decisions

- No global React runtime in `apps/web`
- No Radix/shadcn bundle
- HTML-first pages with minimal client JS
- Price calculator implemented as a local enhancement only
- FAQ implemented with semantic HTML instead of JS-heavy accordion runtime

## Follow-Up Optimization Tasks

- Replace remote hero and vehicle imagery with local optimized assets.
- Review font delivery and move to local font hosting if needed.
- Add image sizing audit for LCP blocks.
- Audit CSS for unused selectors after full page migration settles.
- Revisit Strapi integration after frontend SEO structure is stable.

## Infrastructure Notes

- Keep `apps/cms` untouched for v1 frontend migration.
- PM2 config can continue to run Astro SSR from `apps/web/dist/server/entry.mjs`.
- Before production launch:
  - keep `PUBLIC_SITE_URL=https://nskpereezd.ru` or leave it unset during production build
  - verify redirects
  - verify robots/sitemap on the final domain

## Release Hardening Notes

- `robots.txt` now uses build-time `PUBLIC_SITE_URL` with a safe fallback to `https://nskpereezd.ru`, so a missing env no longer flips the site into accidental `Disallow: /`.
- Structured data uses `LocalBusiness` site-wide and as `Service.provider`, which is a safer baseline for validator compatibility than a narrower business subtype.
- Site leads now go through `browser -> /api/leads/ -> CRM API`, so the CRM shared token stays server-side and never enters the client bundle.
- Lead relay runtime requires private envs `CRM_API_BASE_URL` and `CRM_SHARED_TOKEN`; these values must not be exposed through `PUBLIC_*`.

## Security Note

- Environment files currently contain live-looking secrets and tokens.
- Secret rotation is outside this frontend task but should be treated as a separate operational issue.
