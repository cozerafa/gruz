# Components Map

## Layout Components

- `BaseLayout`
  - global metadata
  - global styles
  - header/footer/mobile CTA
  - shared schema injection
- `ServiceLayout`
  - commercial service template
  - breadcrumbs
  - included sections, pricing, FAQs, calculator, reviews
- `SeoLandingLayout`
  - district landing template
  - local intro
  - district highlights
  - related service links

## Navigation

- `Header`
- `Footer`
- `StickyMobileBar`
- `Breadcrumbs`
- `Logo`

## Cards And Reusable UI Blocks

- `InfoBadge`
- `ServiceCard`
- `VehicleCard`
- `PackageCard`
- `PriceTable`
- `CaseCard`
- `ReviewCard`
- `FeatureGrid`
- `FaqList`

## Page Sections

- `HeroSection`
- `StatsSection`
- `ContactOptions`
- `CallbackForm`
- `PriceCalculator`
- `StructuredData`

## Islands / JS

- `PriceCalculator`
  - local client-enhanced calculator without React
  - outputs live estimate, builds `calculator_payload` and submits lead through site relay
- `CallbackForm`
  - embedded into `ContactOptions`
  - submits callback leads through the same site relay

## Components Explicitly Not Migrated From Archive

- generated Radix wrappers under `src/components/ui`
- React `Root`
- `react-router` page shell
- Figma Make fallback image wrapper

## Reuse Strategy

- Keep visual reuse high through data-driven templates.
- Prefer semantic HTML over UI-runtime abstractions.
- Reuse content shapes across:
  - home sections
  - service pages
  - district pages
  - sitemap and SEO metadata generation
