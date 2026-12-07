/**
 * seed-seo.mjs
 *
 * Seeds default SEO titles, descriptions and OG images into Sanity.
 * It ONLY fills fields that are empty: values an editor has already entered
 * are never overwritten. When a document has an unpublished draft, the draft
 * is patched as well so Studio does not show stale empties.
 *
 * Usage (from /studio):
 *   node scripts/og/render.mjs                    # render OG cards first
 *   node scripts/seed-seo.mjs                     # dry run (default), prints the plan
 *   SANITY_API_TOKEN=... node scripts/seed-seo.mjs --apply
 */
import { createClient } from '@sanity/client';
import { createReadStream, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEO_ENTRIES, validate } from './seo-content.mjs';

const apply = process.argv.includes('--apply');
// Re-uploads OG cards that Alpha's seed script created earlier (filename alpha-og-*). Editor-chosen images are never replaced.
const replaceOwnOg = process.argv.includes('--replace-og');
const here = dirname(fileURLToPath(import.meta.url));
const ogDir = resolve(here, 'og/out');

if (apply && !process.env.SANITY_API_TOKEN) {
  console.error('SANITY_API_TOKEN is required with --apply');
  process.exit(1);
}

const problems = validate();
if (problems.length) {
  console.error('Copy validation failed:\n' + problems.join('\n'));
  process.exit(1);
}

const client = createClient({
  projectId: '4earmfty',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
  perspective: 'raw',
});

const imageRefs = new Map();
async function ensureImage(card) {
  if (imageRefs.has(card)) return imageRefs.get(card);
  const file = resolve(ogDir, `og-${card}.png`);
  if (!existsSync(file)) throw new Error(`Missing ${file}. Run: node scripts/og/render.mjs`);
  const asset = await client.assets.upload('image', createReadStream(file), {
    filename: `alpha-og-${card}.png`,
    title: `OG card: ${card}`,
  });
  imageRefs.set(card, asset._id);
  return asset._id;
}

async function findDocs(match) {
  const filter = match.id
    ? `_id in [$id, "drafts." + $id]`
    : `_type == $type && (${match.field} == $value || _id in path("drafts.**") && ${match.field} == $value)`;
  return client.fetch(
    `*[${filter}${match.id ? '' : ''}]{_id, _type, "t": seo.metaTitle, "d": seo.metaDescription, "i": seo.ogImage.asset._ref, "iname": seo.ogImage.asset->originalFilename}`,
    { id: match.id, type: match.type, value: match.value },
  );
}

const isEmpty = (v) => typeof v !== 'string' || v.trim() === '';
let patches = 0;

for (const entry of SEO_ENTRIES) {
  const docs = (await findDocs(entry.match)).filter((d) => d._type === entry.match.type);
  if (docs.length === 0) {
    console.log(`SKIP  ${entry.key.padEnd(30)} no matching document`);
    continue;
  }
  for (const doc of docs) {
    const set = {};
    if (isEmpty(doc.t)) set['seo.metaTitle'] = entry.title;
    if (isEmpty(doc.d)) set['seo.metaDescription'] = entry.description;
    const ownImage = typeof doc.iname === 'string' && doc.iname.startsWith('alpha-og-');
    const needsImage = Boolean(entry.og) && (!doc.i || (replaceOwnOg && ownImage));
    const fields = [...Object.keys(set).map((k) => k.replace('seo.', '')), ...(needsImage ? ['ogImage'] : [])];
    if (fields.length === 0) {
      console.log(`KEEP  ${entry.key.padEnd(30)} ${doc._id}  (already filled)`);
      continue;
    }
    console.log(`${apply ? 'PATCH' : 'PLAN '} ${entry.key.padEnd(30)} ${doc._id}  -> ${fields.join(', ')}`);
    if (!apply) continue;

    if (needsImage) {
      const ref = await ensureImage(entry.og);
      set['seo.ogImage'] = { _type: 'image', asset: { _type: 'reference', _ref: ref } };
    }
    await client.patch(doc._id).setIfMissing({ seo: { _type: 'seo' } }).set(set).commit();
    patches += 1;
  }
}

console.log(apply ? `\nDone. ${patches} document(s) patched.` : '\nDry run only. Re-run with --apply (and SANITY_API_TOKEN) to write.');
