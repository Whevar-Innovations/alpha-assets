/**
 * sync-team-from-design.mjs
 *
 * Reads the approved About page mockup (about.html from "AAM-Website Review v2") and compares each
 * team member's role, bio, group and display order with the live `teamMember` documents, so the
 * content does not have to be re-typed. Photos are not touched.
 *
 * Dry run by default: prints a per-person report. With --apply it patches changed fields on BOTH
 * the published and draft documents, and creates people who are missing (without a photo; add one
 * in Studio).
 *
 *   node scripts/sync-team-from-design.mjs "<path>/about.html"
 *   SANITY_API_TOKEN=... node scripts/sync-team-from-design.mjs "<path>/about.html" --apply
 */
import { readFileSync } from 'node:fs';
import { createClient } from '@sanity/client';

const file = process.argv[2];
const APPLY = process.argv.includes('--apply');
if (!file || file.startsWith('--')) {
  console.error('Usage: node scripts/sync-team-from-design.mjs <about.html> [--apply]');
  process.exit(1);
}

const client = createClient({
  projectId: '4earmfty',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ');
const text = (html) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const norm = (s) => (s ?? '').toLowerCase().replace(/[^a-z]/g, '');

function parseDesign(html) {
  const clean = html.replace(/data:[a-z]+\/[a-z+.-]+;base64,[A-Za-z0-9+/=]+/g, 'DATA');

  const bios = {};
  for (const m of clean.matchAll(/<template id="aam-bio-([^"]+)">([\s\S]*?)<\/template>/g)) {
    const paragraphs = [...m[2].matchAll(/<div class="aam-bio__text">([\s\S]*?)<\/div>/g)]
      .flatMap((d) => [...d[1].matchAll(/<p>([\s\S]*?)<\/p>/g)].map((p) => text(p[1])))
      .filter(Boolean);
    bios[m[1]] = paragraphs.join('\n\n');
  }

  const people = [];
  for (const g of clean.matchAll(/<div class="aam-tgrid" data-group="([^"]+)"[^>]*>([\s\S]*?)(?=<div class="aam-tgrid"|<div id="aam-bio-panel")/g)) {
    const category = g[1].toLowerCase();
    let order = 0;
    for (const c of g[2].matchAll(/<(button|div)\b([^>]*\bclass="aam-tcard[\s"][^>]*)>([\s\S]*?)<\/\1>/g)) {
      order += 1;
      const pid = /data-pid="([^"]+)"/.exec(c[2])?.[1];
      const name = text(/class="aam-tcard__name">([\s\S]*?)<\/span>/.exec(c[3])?.[1] ?? '');
      const role = text(/class="aam-tcard__title">([\s\S]*?)<\/span>/.exec(c[3])?.[1] ?? '');
      if (name) people.push({ name, role, category, order, bio: pid ? (bios[pid] ?? '') : '' });
    }
  }
  return people;
}

async function main() {
  const design = parseDesign(readFileSync(file, 'utf8'));
  console.log(APPLY ? 'MODE: apply\n' : 'MODE: dry run (pass --apply to write)\n');
  console.log(`Design: ${design.length} people (${design.filter((p) => p.bio).length} with bios)\n`);

  const live = await client.fetch('*[_type == "teamMember"]{_id, name, role, bio, category, order, isActive}');
  const liveByName = new Map();
  for (const doc of live) {
    const key = norm(doc.name);
    liveByName.set(key, [...(liveByName.get(key) ?? []), doc]);
  }

  for (const person of design) {
    const docs = liveByName.get(norm(person.name));
    console.log(`== ${person.name} [${person.category} #${String(person.order)}]`);
    if (!docs?.length) {
      console.log('   NOT IN CMS -> would create (no photo; upload one in Studio)');
      if (APPLY) {
        if (!process.env.SANITY_API_TOKEN) throw new Error('SANITY_API_TOKEN is required with --apply');
        await client.create({ _type: 'teamMember', isActive: true, ...person });
        console.log('   created');
      }
      continue;
    }
    for (const doc of docs) {
      const set = {};
      for (const field of ['role', 'category', 'order']) {
        if (doc[field] !== person[field]) {
          set[field] = person[field];
          console.log(`   ${doc._id}: ${field}: ${JSON.stringify(doc[field])} -> ${JSON.stringify(person[field])}`);
        }
      }
      if (person.bio && (doc.bio ?? '').trim() !== person.bio.trim()) {
        set.bio = person.bio;
        console.log(`   ${doc._id}: bio differs (${String((doc.bio ?? '').length)} -> ${String(person.bio.length)} chars)`);
      }
      if (doc.isActive === false) console.log(`   ${doc._id}: note: marked inactive in the CMS (left as is)`);
      if (Object.keys(set).length === 0) console.log(`   ${doc._id}: up to date`);
      else if (APPLY) {
        if (!process.env.SANITY_API_TOKEN) throw new Error('SANITY_API_TOKEN is required with --apply');
        await client.patch(doc._id).set(set).commit();
        console.log('   written');
      }
    }
  }

  const designKeys = new Set(design.map((p) => norm(p.name)));
  const extra = live.filter((d) => !designKeys.has(norm(d.name)) && d.isActive !== false);
  if (extra.length) {
    console.log('\nIn the CMS (active) but not in the design (left untouched):');
    extra.forEach((d) => console.log(`   - ${d.name} (${d.role ?? ''})`));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
