/**
 * migrate-home-logo-groups.mjs
 *
 * Moves the single "Partner & Regulator Logos" row on the Home page into the two groups used by the
 * approved design (v2): Our Regulators / Our Partners. Also adds the "Our Clients" heading.
 *
 *   - logos whose name looks like a regulator (CMA / Capital Markets / URBRA / Authority) -> regulatorsGroup
 *   - all other logos -> partnersGroup
 *   - headings/descriptions use the approved design copy when the group is not yet set
 *   - legacy fields are left untouched (hidden in Studio) so nothing is lost
 *
 * Dry run by default. Pass --apply to write. Patches BOTH published and draft documents.
 *
 *   SANITY_API_TOKEN=... node scripts/migrate-home-logo-groups.mjs
 *   SANITY_API_TOKEN=... node scripts/migrate-home-logo-groups.mjs --apply
 */
import { createClient } from '@sanity/client';
import { randomBytes } from 'node:crypto';

const APPLY = process.argv.includes('--apply');

const client = createClient({
  projectId: '4earmfty',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

const key = () => randomBytes(6).toString('hex');
const isRegulator = (name) => /\b(cma|capital markets|urbra|authority|regulator)/i.test(name ?? '');
const withKeys = (logos) => logos.map((l) => ({ ...l, _key: l._key ?? key() }));

function plan(doc) {
  const set = {};
  const notes = [];
  const legacy = Array.isArray(doc.partnerLogos) ? doc.partnerLogos : [];

  if (!doc.regulatorsGroup) {
    const logos = withKeys(legacy.filter((l) => isRegulator(l.name)));
    set.regulatorsGroup = {
      _type: 'logoGroup',
      heading: 'Our Regulators',
      description: 'Licensed and regulated by the Capital Markets Authority of Uganda.',
      logos,
    };
    notes.push(`regulatorsGroup <- ${logos.map((l) => l.name).join(', ') || '(no logos; site falls back to default CMA logo)'}`);
  }
  if (!doc.partnersGroup) {
    const logos = withKeys(legacy.filter((l) => !isRegulator(l.name)));
    set.partnersGroup = {
      _type: 'logoGroup',
      heading: 'Our Partners',
      description:
        'Client assets are held in independent custody by KCB Bank Uganda and ABSA Bank Uganda, trusted and regulated banking institutions.',
      logos,
    };
    notes.push(`partnersGroup <- ${logos.map((l) => l.name).join(', ') || '(no logos; site falls back to default KCB/ABSA logos)'}`);
  }
  if (doc.clientsHeading == null) {
    set.clientsHeading = 'Our Clients';
    notes.push('clientsHeading -> "Our Clients"');
  }
  if (doc.clientsVisible == null) {
    set.clientsVisible = true;
    notes.push('clientsVisible -> true (section stays hidden until client logos are added)');
  }
  return { set, notes };
}

async function main() {
  console.log(APPLY ? 'MODE: apply\n' : 'MODE: dry run (pass --apply to write)\n');
  const docs = await client.fetch('*[_id in ["homePage", "drafts.homePage"]]');
  if (docs.length === 0) {
    console.log('No homePage document found. Nothing to do.');
    return;
  }
  for (const doc of docs) {
    const { set, notes } = plan(doc);
    console.log(`== ${doc._id}`);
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
