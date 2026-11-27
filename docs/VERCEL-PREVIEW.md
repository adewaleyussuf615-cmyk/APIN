# Vercel general preview

Import the GitHub repository into Vercel and select the preview branch.

- Framework: Next.js
- Root Directory: apps/web
- Node.js: 24.x
- Include source files outside the Root Directory: enabled (npm workspace lockfile lives at repository root).
- Install and build commands: use the checked-in apps/web/vercel.json settings.
- Output directory: Next.js default; do not override.
- No environment variables or external database are required for this content preview.

The preview deliberately sends noindex/nofollow headers. Public content and downloads are included locally. Strapi is a separate future service and is not deployed to Vercel. Enquiries prepare email drafts; CMS editing and direct form delivery are not yet connected. See MIGRATION-STATUS.md for remaining launch work.

To share without Vercel sign-in, review Deployment Protection in the Vercel project and use a public deployment URL. Do not point the existing APIN domain at this preview.

Reference: https://vercel.com/docs/monorepos
