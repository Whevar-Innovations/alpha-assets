/**
 * update-service-ctas-v2.mjs
 *
 * Seeds the new per-service call to action (shown at the end of each service article) with the
 * copy from the approved design (v2). Only fills a service whose ctaHeading is still empty, so
 * edits made in Studio are never overwritten.
 *
 * Also aligns the Pension service title with the design ("... (Coming Soon)").
 * Services are matched by slug. Dry run by default; --apply writes to BOTH published and draft docs.
 *
 *   SANITY_API_TOKEN=... node scripts/update-service-ctas-v2.mjs
 *   SANITY_API_TOKEN=... node scripts/update-service-ctas-v2.mjs --apply
 */
import { createClient } from '@sanity/client';

const APPLY = process.argv.includes('--apply');
const PORTAL_URL = 'https://invest.alphaeastafrica.com/';

const client = createClient({
  projectId: '4earmfty',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

const portal = { label: 'Visit the Client Portal', linkType: 'external', url: PORTAL_URL };

const SERVICE_CTAS = {
  'separately-managed-accounts': { heading: 'Ready to open a Separately Managed Account?', button: portal },
  'direct-lending': { heading: 'Interested in Direct Lending?', button: portal },
  'investment-advisory': {
    heading: 'Want an independent view of your portfolio?',
    button: { label: 'Request a Confidential Portfolio Review', linkType: 'internal', url: '/contact' },
  },
  'unit-trusts': { heading: 'Unit Trusts are coming soon', button: portal },
  'pension-and-retirement-mandates': {
    heading: 'Pension & Retirement Mandates are coming soon',
    button: portal,
    title: 'Pension & Retirement Mandates (Coming Soon)',
  },
};

async function main() {
  console.log(APPLY ? 'MODE: apply\n' : 'MODE: dry run (pass --apply to write)\n');
  const slugs = Object.keys(SERVICE_CTAS);
  const docs = await client.fetch(
    '*[_type == "service" && slug.current in $slugs]{_id, title, "slug": slug.current, ctaHeading, ctaButton}',
    { slugs }
  );
  const drafts = await client.fetch(
    '*[_type == "service" && _id in path("drafts.**") && slug.current in $slugs]{_id, title, "slug": slug.current, ctaHeading, ctaButton}',
    { slugs }
  );

  for (const slug of slugs) {
    if (!docs.concat(drafts).some((d) => d.slug === slug)) console.log(`!! no service with slug "${slug}" found`);
  }

  for (const doc of [...docs, ...drafts]) {
    const spec = SERVICE_CTAS[doc.slug];
    const set = {};
    const notes = [];
    if (!doc.ctaHeading) {
      set.ctaHeading = spec.heading;
      set.ctaButton = { _type: 'ctaButton', variant: 'primary', isVisible: true, ...spec.button };
      notes.push(`CTA -> "${spec.heading}" / "${spec.button.label}" (${spec.button.url})`);
    }
    if (spec.title && doc.title !== spec.title) {
      set.title = spec.title;
      notes.push(`title: "${doc.title}" -> "${spec.title}"`);
    }
    console.log(`== ${doc._id} (${doc.slug})`);
    if (notes.length === 0) console.log('   already up to date');
    notes.forEach((n) => console.log(`   - ${n}`));
    if (APPLY && Object.keys(set).length > 0) {
      if (!process.env.SANITY_API_TOKEN) throw new Error('SANITY_API_TOKEN is required with --apply');
      await client.patch(doc._id).set(set).commit();
      console.log('   written');
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
