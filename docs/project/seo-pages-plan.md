# SEO Pages Plan

## Principles

- Commercial pages and SEO pages must coexist without cannibalization.
- Do not generate a full service x district matrix in v1.
- Every indexed page must have:
  - unique title
  - unique H1
  - unique meta description
  - clear user intent
  - internal links to adjacent intent pages

## Commercial Layer

- Main role: convert core demand
- Pages:
  - home
  - service hub
  - each core service page

## Local SEO Layer

- Main role: capture district-based intent
- Pages:
  - district hub
  - curated district pages with unique intros and local specifics

## Chosen District Set For V1

- Центральный
- Заельцовский
- Октябрьский
- Ленинский
- Калининский
- Советский

These districts are enough to validate the architecture without turning the SEO layer into low-value mass pages.

## Metadata Rules

- Canonical: self-canonical on indexable pages
- Legacy routes: redirect, never canonicalize to themselves
- Robots:
  - production: indexable commercial/local pages
  - non-production: noindex
- Sitemap:
  - generated from service and district data maps

## Structured Data

- Site-wide `LocalBusiness`
- `LocalBusiness` should stay honest:
  - include description and working hours specification
  - do not publish a physical address in schema until it is explicitly approved for public use
- Service pages: `Service`
- Pages with breadcrumb UI: `BreadcrumbList`
- FAQ sections with real visible answers: `FAQPage`
- Do not add `AggregateRating` or `Review` schema without confirmed source data on the page

## Duplicate Protection

- No auto-created district page unless it has:
  - unique intro
  - district-specific notes
  - related services
  - local FAQ content
- Do not create archive-like alias pages for sublabels such as:
  - “Переезд 2-комнатной квартиры”
  - “Газель 3т”
  - “Переезд склада”
  until dedicated content and routing rules are approved.
