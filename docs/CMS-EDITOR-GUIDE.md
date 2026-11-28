# Local CMS editor guide

The local CMS is at http://127.0.0.1:1337/admin. It is separate from the Vercel preview. AWS connection is deferred by the project owner's instruction.

## First use

Create the first administrator in the local registration screen. Choose your own password; do not share it in chat. Invite the named APIN staff and assign Editor, Reviewer or Approver roles. Keep Super Admin for technical administration.

## Editing a page

1. In Content Manager, open **Website page** and locate a page by title or route.
2. Edit its title, date and ordered content blocks. Blocks support paragraph, heading, quote, image and link. Existing image paths refer to bundled /assets/ files. To replace one, select an image in Upload and supply Upload alt text. For a downloadable document, use a link block, select Upload and enter descriptive link text. Uploads are limited to 25 MB. The website delivers JPEG, PNG, WebP, GIF, AVIF, PDF, DOC and DOCX files attached to approved published content; draft-only files are not exposed through the website.
3. Keep the route unchanged unless the redirect map is updated. Give each image descriptive alternative text. Use internal links for migrated APIN pages.
4. Replace the unassigned owner with the responsible APIN content owner. Record purpose, review date and SEO details. Story consent must be confirmed before publishing a story.
5. Save as a draft. A Reviewer marks the content in review; an Approver sets approval to approved and uses Publish. Editors cannot approve or publish. Draft imports are not institutional approval.
6. Unpublish withdraws a page from CMS delivery. The separately configured snapshot preview remains unchanged until CMS mode is deliberately enabled.

## Homepage

Website homepage controls the hero, introductions, featured stories, navigation groups and their links, news cards, reach section, video feature, team and partner panels, footer and social links. Expand repeatable components to edit or reorder entries. Keep at least one entry in each list. Image Upload replaces the bundled image; supply its Upload Alt Text. Use internal destinations for rebuilt APIN pages. The map drawing and APIN logo remain brand assets in the website code.

## Local operation

Start Docker Desktop. From the repository run npm run setup:local --workspace=@apin/cms, then npm run dev --workspace=@apin/cms. PostgreSQL is bound to 127.0.0.1:5433 and Strapi to 127.0.0.1:1337. The Docker volume persists data between restarts.

The importer runs only when APIN_IMPORT_MIGRATION=true. It creates missing routes as drafts and preserves existing CMS edits. Turn this flag off after the initial import. Do not delete the database volume to stop the service.

## Connecting the website later

The website defaults to APIN_CONTENT_SOURCE=snapshot. After review and publication, set APIN_CONTENT_SOURCE=cms, CMS_URL and CMS_READ_TOKEN in the website server environment. Use the same CMS_READ_TOKEN as the CMS. Never prefix secrets with NEXT_PUBLIC_. The ignored .env.cms-local file is a prepared template, not automatically enabled.

CMS mode serves only published, approved records. It does not fall back to the migration snapshot if the CMS is unavailable or a record is unpublished. Home must be published before switching. Requests are fresh; unpublishing takes effect on subsequent requests. AWS must provide an authenticated private network path from the website server to Strapi; localhost settings cannot be used by Vercel.

## Verification

From apps/cms, after compilation, run node scripts/editorial-test.cjs against the local database only. It creates and removes its own temporary record; no imported content is approved or published. Checks cover editor restrictions, required approval, publication, unpublishing, real media uploads, image alternative text and populated homepage fields. From apps/web, node scripts/cms-delivery-test.cjs checks the production build against an isolated local fixture (ports 1338 and 3001), without publishing imported content.
