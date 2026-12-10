# Design Audit: NSK Pereezd Archive

## Summary

- Source file in repo root: `Адаптивный веб-сайт для NSK Pereezd-2.zip`
- `AGENTS.md` references `Адаптивный веб-сайт для NSK PereezdV2`
- This is a naming mismatch and must be treated as a documented discrepancy, not silently ignored.
- The archive is not a raw Figma export. It is a Figma Make code bundle with a runnable frontend prototype.

## Archive Type

- Stack: React 18, Vite 6, TypeScript/TSX, `react-router`, Tailwind CSS v4, `lucide-react`
- UI generation source: Figma Make
- Additional generated layer: large `shadcn/ui` / Radix component bundle
- Production readiness: low to medium
  - good as a design/content source
  - not suitable for direct 1:1 migration into Astro

## Page Map Found In Archive

- `/` home landing
- `/apartment-moving` detailed apartment moving page
- `/office-moving` detailed office moving page
- `/truck-rental` short service page
- `/loaders` short service page
- `/furniture-assembly` short service page
- `/heavy-items` short service page
- `/packing` short service page
- `/urgent-moving` short service page
- `/trash-removal` short service page
- `*` 404

## Layout And Navigation

- Global shell: `Header -> main -> Footer -> StickyMobileCTA`
- Home page uses anchor navigation: `services`, `fleet`, `prices`, `cases`, `calculator`, `reviews`, `faq`, `about`, `contacts`
- Header contains:
  - desktop navigation
  - mega menu with service groups and sublabels
  - mobile menu
  - top bar with contacts and working hours

## Reusable Blocks

- Hero blocks
- Stats section
- Info/USP badges
- Service cards
- Vehicle cards
- Package cards
- Price tables
- Case cards
- Review cards
- FAQ accordion
- Price calculator + contact widget pair
- CTA sections
- Breadcrumb-like blocks on long-form service pages

## Styling And Responsive Rules

- Mobile-first Tailwind v4
- Design tokens and utility rules are defined in `src/styles/globals.css`
- `src/index.css` appears to be compiled/generated output and should not be used as the migration source of truth
- Main patterns:
  - `container-custom` max width around 1200px
  - responsive grids `1 -> 2 -> 3`
  - section spacing `py-12 md:py-16 lg:py-24`
  - desktop nav at `lg`
  - top bar hidden below `md`
  - sticky mobile CTA shown only on mobile

## Real Interactivity In Archive

- Mobile menu open/close
- Desktop mega menu open/close
- Smooth scroll CTA buttons
- "Working now" status based on current hour
- Price calculator
- FAQ accordion
- Contact and callback forms

## Migration Conclusions

- Do not migrate `react-router`, Radix primitives, or the generated `ui/` layer.
- Use the archive as a source of:
  - page structure
  - copy
  - pricing logic
  - component inventory
  - visual tokens
- Rebuild in Astro as HTML-first pages.
- Keep client-side behavior only for the calculator and minimal navigation enhancement if needed.

## Known Gaps

- SEO landing pages by district are not present in the archive.
- Only two service pages are content-rich enough to act as long-form commercial templates.
- Many images are remote and should be replaced or localized later for performance stability.
