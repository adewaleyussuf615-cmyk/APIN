# Independent APIN website — migration status

The new public website renders its content from apps/web/content/pages.json and serves its images and documents from public/assets. It makes no runtime requests to the previous APIN website. Source URLs are retained in private migration records for traceability.

## Delivered

- 233 internal content pages, including 106 distinct research publication records; six duplicate publication records consolidated with redirects.
- 659 migrated image and document files, plus the original homepage image set and locally hosted font.
- About, leadership, biographies, capabilities, disease programmes, stories, news, gallery, publications, newsletters, research ethics, partnership, careers and contact pages.
- Shared desktop and mobile navigation, local search with section filters and pagination, low-bandwidth mode, local document links and legacy address redirects.
- Contact and partnership forms prepare an email draft; they do not submit to a backend or claim delivery.
- Template samples and placeholder FAQ/location copy excluded or replaced with source-supported content.

## Source gaps

Four source downloads returned HTTP 404: IRB application form A; data-abstraction form B; national ART data collection tools; and the Ware ethnographic adherence paper. See docs/migration/assets.json for exact sources. Broken download controls are omitted. Original source records remain in docs/migration/source-pages.json.

## Remaining full-platform work before launch

The Vercel preview uses a curated local content snapshot. Local Strapi/PostgreSQL, page imports, full homepage content mapping and upload delivery are implemented and tested. CMS editor review, CRM enquiry delivery, newsletter subscription delivery, current vacancies, approved privacy/terms, content consent and final editorial approval remain. Advanced impact data, studies/investigator/innovation collections and multilingual content need approved records and implementation. Hosting, domain cutover and redirects must be checked in the production environment. The staging noindex flag remains on.

This is a standalone public-site content build, not a claim that the complete 6–8 week platform is launch-ready.

## Validation

Production build and ESLint passed. Desktop and mobile research navigation/search and the email draft preparation were checked in the browser. The page audit checks every content route, local asset references, old-site outbound dependencies and the 404 response; results are saved separately.

## Local CMS integration update

Strapi/PostgreSQL now runs locally. All 233 pages were imported as drafts; a private published-content feed and explicit website CMS mode are implemented. Vercel remains on the snapshot until approved CMS content and private hosting are ready. See CMS-EDITOR-GUIDE.md and PHASE-A-ACCEPTANCE.md for verified scope and remaining work.
