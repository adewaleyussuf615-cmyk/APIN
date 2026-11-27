# APIN CMS

Private Strapi 5 CMS backed by PostgreSQL. All content types use the shared
Website content metadata component and Draft & Publish.

## Local setup

1. Copy the repository's `.env.example` to `apps/cms/.env`.
2. Set the database credentials and unique Strapi secrets in `apps/cms/.env`.
   `APP_KEYS` must contain comma-separated values. Do not commit the resulting
   `.env` file.
3. Start PostgreSQL, then run `npm run dev --workspace=@apin/cms`.
4. Create the first Strapi administrator at `/admin`. Assign staff the
   `Editor`, `Reviewer`, or `Approver` role under the administration settings.

The bootstrap registers those staff roles. Editors can create and edit drafts;
Reviewers can move content into review; only Approvers can approve and publish.
Every publish checks `metadata.approvalStatus`, image alt text, Story or
Investigator consent, and Statistic provenance.

To insert draft-only placeholder records into empty collections, set
`APIN_SEED_PLACEHOLDERS=true` in `apps/cms/.env` before starting Strapi. Seed
records are marked `[PLACEHOLDER: ...]`; no invented statistics or dates are
created. Statistic and Policy collections are intentionally not seeded because
their required provenance/review dates must come from APIN.
