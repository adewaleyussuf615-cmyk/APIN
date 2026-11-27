# APIN website design system

## Authority

User-selected visual authority: rendered FHI 360 homepage inspected top to bottom at desktop and mobile sizes. APIN owns the content, imagery and identity. This overrides generic design-template preferences.

## Direction contract

THESIS: Institutional confidence through bold editorial typography, expansive real photography and a clear path from mission to stories to engagement.

OWN-WORLD: White, deep teal, aqua and lime from existing APIN tokens and logo. Pill buttons, oversized headings, circular editorial crops, broken rings, subtle concentric arcs and soft wave transitions echo the approved reference's composition.

STORY: Understand APIN, see its community work, explore research and public health activity, then find work or partnership opportunities.

FIRST VIEWPORT: White two-level header, logo left, utilities upper right, navigation below; large left-aligned two-line desktop headline; paragraph and primary story CTA; full-width documentary photograph beginning below the copy and overlapping the teal introduction band.

FORM: Explicit user-selected reference, code-led implementation; seed: none (unavailable). Desktop story text/image columns reverse for the media feature. Mobile stacks content with story text first and media image first. News remains horizontal. Footer reorders on mobile.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Tokens

- Primary #075675; dark #073E53; text #243642; aqua #55BECA; lime #A8D438.
- Noto Sans, self-hosted Latin variable WOFF2; 400 body, 600 controls, 800 section titles, 900 hero.
- Hero 48–80 px desktop with 1.1 line height; mobile floor 42 px.
- Section headings 38–60 px; news/action headings 32–48 px.
- Body 18–21 px; navigation 13–15 px desktop; mobile menu 24 px.
- Desktop gutters 3.1vw; mobile gutters 16 px. Main shell max-width 1560 px.
- Large cards radius 16 px; small controls fully rounded.
- Main content stacks at 700 px; navigation changes at 1000 px.

## Motion and accessibility

Featured stories are manually advanced; no timed rotation. Horizontal news scrolling respects reduced-motion preference. Careers/partnership expansion responds to hover and keyboard focus; touch devices retain both actions. Dialog uses native modal focus handling. Escape closes navigation/search, and keyboard focus outlines are visible.

## Finish review

Desktop, 390 px mobile and 768 px tablet were visually inspected. Mega-menu and mobile accordion opened successfully. Story carousel changed content; news controls advanced the track. Low-bandwidth mode produced zero editorial image elements and restored normal imagery when disabled. Search panel opened with input focus. No page-level horizontal overflow at tested widths.

Verdict: homepage and migrated internal-page templates are suitable for user review. CMS integration, newsletter delivery and final launch approval remain pending. This is not a formal accessibility or performance certification.

## Reference correction — 26 November 2026

Visually inspected the rendered FHI 360 homepage, overview, stories, article and resource-listing templates. Implemented independently with APIN branding, content and local assets.

- Homepage: 3:2 lead photograph, overlapping introduction, circular features with broken rings, full-width Nigeria map band, horizontal news rows, engagement panels and divided footer.
- Overview: full-width 430 px banner, breadcrumbs and italic caption, left navigation rail, 760 px reading column and right share controls. Headings approximately 58 px; introductory text approximately 28 px.
- Story hubs: dark background, Explore rail, generous introduction spacing and three-column photographic tiles. Mobile tiles retain readable titles without hover.
- Articles: lead image before date and headline, restrained reading width and related content.
- Publications: concentric-arc title band, light-gray results background, search/filter rail and horizontal white result cards. All 106 publications have previews rendered from their local PDF first pages.
- Navigation: current-section indicator and vertical feature cards in mega menus. Mobile content stacks; the header switches to its compact menu.

Five original story images recovered from the source site's page styles are recorded in docs/migration/story-image-provenance.json. A sixth image was too small to use. Publication previews derive directly from the migrated PDFs; content/publication-covers.json maps their destinations.

Desktop story imagery, publication covers and the corrected homepage were visually checked after media integration. Mobile resource layout and search were checked at 390 px. This is a close structural adaptation, not a claim of pixel-identical rendering or exhaustive device testing.
