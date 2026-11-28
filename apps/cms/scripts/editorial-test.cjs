const assert = require('node:assert/strict');
const path = require('node:path');
const { createStrapi } = require('@strapi/strapi');

async function main() {
  if (process.env.NODE_ENV === 'production') throw new Error('Run only against the local test CMS.');
  process.env.APIN_IMPORT_MIGRATION = 'false';
  const app = await createStrapi({ appDir: process.cwd(), distDir: path.join(process.cwd(), 'dist') }).load();
  const documents = app.documents('api::website-page.website-page');
  const created = [];
  const as = (code, callback) => app.requestContext.run({ state: { user: { roles: [{ code }] } } }, callback);
  const checks = [];
  try {
    const data = { title: '[TEST] Editorial workflow', route: '/test-editorial-' + Date.now(), metadata: { owner: 'Automated test', approvalStatus: 'draft' }, contentBlocks: [{ type: 'paragraph', text: 'Temporary integration-test content.' }] };
    await assert.rejects(() => as('apin-editor', () => documents.create({ status: 'published', data })), /Save the draft/);
    checks.push('Direct publication bypass rejected');
    const draft = await documents.create({ status: 'draft', data });
    created.push(draft.documentId);
    await assert.rejects(() => as('apin-editor', () => documents.update({ documentId: draft.documentId, data: { metadata: { owner: 'Automated test', approvalStatus: 'approved' } } })), /Only an Approver/);
    await assert.rejects(() => as('apin-editor', () => documents.publish({ documentId: draft.documentId })), /Only an Approver/);
    await assert.rejects(() => as('apin-approver', () => documents.publish({ documentId: draft.documentId })), /must be approved/);
    checks.push('Editor cannot approve or publish; unapproved draft cannot publish');
    await as('apin-approver', () => documents.update({ documentId: draft.documentId, data: { metadata: { owner: 'Automated test', approvalStatus: 'approved' } } }));
    await as('apin-approver', () => documents.publish({ documentId: draft.documentId }));
    const controller = app.controller('api::website-page.site-content');
    const context = () => ({ request: { headers: { authorization: 'Bearer ' + process.env.CMS_READ_TOKEN } }, status: 200, body: null });
    let ctx = context(); await controller.index(ctx);
    assert(ctx.body.pages.some(page => page.route === data.route));
    assert(!JSON.stringify(ctx.body).includes('Automated test'));
    checks.push('Approved publication appears in sanitized feed');
    await as('apin-approver', () => documents.unpublish({ documentId: draft.documentId }));
    ctx = context(); await controller.index(ctx);
    assert(!ctx.body.pages.some(page => page.route === data.route));
    checks.push('Unpublishing removes page from feed');
    await as('apin-approver', () => documents.update({ documentId: draft.documentId, data: { contentBlocks: [{ type: 'image', src: '/assets/test.webp', alt: '' }] } }));
    await assert.rejects(() => as('apin-approver', () => documents.publish({ documentId: draft.documentId })), /alternative text/);
    checks.push('Image without alternative text cannot publish');
    console.log(JSON.stringify({ passed: checks }, null, 2));
  } finally {
    for (const documentId of created) await documents.delete({ documentId });
    await app.destroy();
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
