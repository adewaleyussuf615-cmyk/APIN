# Phase A acceptance register

Updated 28 November 2026. Local website/CMS development is ready for review. Formal Phase A acceptance remains pending APIN review. AWS is excluded by the project owner's instruction.

## Implemented and checked

- Independent APIN public site: 233 content records, including 106 publication records; local images and documents; no runtime dependency on the old APIN website.
- Homepage, navigation, featured stories, news, panels and footer mapped to editable CMS fields.
- Local Strapi/PostgreSQL: 233 imported page drafts and one homepage draft. Imported content has not been approved or published automatically.
- Editor, Reviewer and Approver workflow; approval required to publish, consent checks for stories, alternative text checks for images.
- Authenticated server-side published-content feed, fresh requests and no fallback to draft/snapshot content in CMS mode.
- Uploaded images and documents delivered through a published-content allowlist, with type/size limits and no browser exposure of the CMS token. Unpublishing removes access on subsequent requests.
- Keyboard focus restoration for search, mobile menu and preferences; desktop and 390px mobile visual/navigation checks.
- Production website build, lint, CMS type checks, editorial/upload integration checks and isolated CMS delivery checks passed.
- Route audit on 28 November: 235 routes, zero failures; missing route returns 404. The audit checks local assets, internal destinations and old-site dependencies.

## Acceptance and launch dependencies

| Item | Owner/status |
| --- | --- |
| Named staff accounts, content owners, dates, consent and final copy approval | APIN review required |
| Four unavailable source documents | APIN replacements required; broken download controls omitted |
| Complete historical URL inventory | Existing aliases implemented; reconcile proposal inventory before cutover |
| Formal WCAG 2.1 AA, Lighthouse and independent security acceptance | Not certified by the development checks above |
| Staff training and task-based acceptance | Editor guide and test steps supplied; APIN session/sign-off pending |
| AWS, production CMS connectivity, cloud backup/restore and domain cutover | Deferred/excluded from this local milestone |

The Vercel preview stays in snapshot mode until the reviewed CMS content and hosting are ready. CRM delivery, advanced research/impact features and multilingual work are later milestones. Current enquiry forms prepare an email draft and do not claim to submit it.

## Review tasks

On desktop and phone: find an expertise page, search a topic, download a publication, read a story and prepare an enquiry. Locally in the CMS: edit a draft, attach an image with alternative text, review, approve and publish test content, then unpublish. Record actual outcomes and issues. Use consented test content only.
