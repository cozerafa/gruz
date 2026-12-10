# Site Structure

## Final Frontend Target

- Frontend app: `apps/web`
- Rendering model: Astro server output with HTML-first pages
- Canonical domain: `https://nskpereezd.ru`
- URL strategy:
  - `/uslugi/` service hub
  - `/uslugi/{service}/` commercial service pages
  - `/rajony/` district hub
  - `/rajony/{district}/` local SEO landing pages

## Main Commercial Pages

- `/`
- `/uslugi/`
- `/uslugi/kvartirnyj-pereezd/`
- `/uslugi/ofisnyj-pereezd/`
- `/uslugi/arenda-gazeli/`
- `/uslugi/gruzchiki/`
- `/uslugi/sborka-mebeli/`
- `/uslugi/perevozka-tyazhelyh-predmetov/`
- `/uslugi/upakovka-veshchej/`
- `/uslugi/srochnyj-pereezd/`
- `/uslugi/vyvoz-musora/`

## SEO / Local Landing Layer

- `/rajony/`
- `/rajony/centralnyj/`
- `/rajony/zaeltsovskij/`
- `/rajony/oktyabrskij/`
- `/rajony/leninskij/`
- `/rajony/kalininskij/`
- `/rajony/sovetskij/`

## Supporting Pages

- `/pravovaya-informatsiya/politika-konfidentsialnosti/`
- `/pravovaya-informatsiya/publichnaya-oferta/`
- `/pravovaya-informatsiya/obrabotka-personalnyh-dannyh/`
- `/404/`

## Redirect Layer

Legacy archive routes should redirect to canonical Astro routes:

- `/apartment-moving` -> `/uslugi/kvartirnyj-pereezd/`
- `/office-moving` -> `/uslugi/ofisnyj-pereezd/`
- `/truck-rental` -> `/uslugi/arenda-gazeli/`
- `/loaders` -> `/uslugi/gruzchiki/`
- `/furniture-assembly` -> `/uslugi/sborka-mebeli/`
- `/heavy-items` -> `/uslugi/perevozka-tyazhelyh-predmetov/`
- `/packing` -> `/uslugi/upakovka-veshchej/`
- `/urgent-moving` -> `/uslugi/srochnyj-pereezd/`
- `/trash-removal` -> `/uslugi/vyvoz-musora/`

## Content Layer Strategy

- v1 source of truth: `src/data`
- Strapi is kept out of the critical path for the first migration release.
- Future CMS integration can consume the same page shapes:
  - site settings
  - services
  - districts
  - FAQ groups
  - reviews
  - price groups

## Internal Linking Rules

- Home links to all core service pages and district hub.
- Service pages link to related districts and adjacent services.
- District pages link back to the most relevant commercial services.
- Legal pages remain crawlable but do not compete with service intent.
