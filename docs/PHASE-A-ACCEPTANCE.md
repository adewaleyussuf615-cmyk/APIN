# Phase A acceptance register

Status: local CMS integration prepared; Phase A is not yet formally accepted.

## Verified implementation

- Public site has 233 content records and 106 distinct publication records, with local images and documents.
- Route audit: 235 routes, zero failures, missing route returns 404.
- Strapi runs locally with PostgreSQL; 233 imported page drafts and one homepage draft.
- Private content feed rejects missing and incorrect keys and returns only approved, published records.
- Website supports explicit snapshot/CMS modes without leaking drafts through snapshot fallback.
- Editor, Reviewer and Approver roles exist. Publication requires approval; story pages require consent; images require alternative text.

## Remaining work / acceptance evidence

| Item | Status / owner |
| --- | --- |
| Homepage featured slots, navigation and footer CMS mapping | Development outstanding; core homepage copy is editable |
| New CMS upload delivery to website | Development outstanding; current media uses migrated local assets |
| First administrator and named staff accounts | User/APIN setup needed |
| Content owner, review dates, consent and approval per page | APIN editorial review required; all imports remain drafts |
| Redirect inventory for every historical URL | Existing aliases implemented; reconcile against the proposal's full crawl before sign-off |
| Four missing source documents | APIN must provide replacements; broken download buttons omitted |
| Accessibility acceptance | Mobile/keyboard spot checks performed earlier; formal WCAG 2.1 AA audit and fixes outstanding |
| Performance and security acceptance | Production build passes; Lighthouse targets and independent security assessment outstanding |
| Staff task testing and training | Guide prepared; APIN session and acceptance results outstanding |
| AWS hosting, backups, restore exercise and private CMS connectivity | Deferred by owner; not part of the local setup |
| Formal Phase A sign-off | Pending APIN review, not implied by code completion |

## Staff review tasks

Use both desktop and phone: find an expertise page; find and download a publication; search a topic; open a story; locate contact information; prepare an enquiry draft. In the CMS: edit a draft, review it, approve and publish a temporary test page, then unpublish it. Record expected result, actual result, issue, owner and retest outcome. Use consented test content only.

CRM delivery, advanced research collections, Impact Explorer and multilingual/AI work remain separate later milestones. Current enquiry forms prepare an email draft and do not claim delivery.
