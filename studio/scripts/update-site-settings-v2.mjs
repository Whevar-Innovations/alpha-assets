/**
 * update-site-settings-v2.mjs
 *
 * Brings the live Site Settings in line with the approved "AAM Website Review v2" design:
 *   - adds the "Create Account / Login" button (portal URL, editable in Studio)
 *   - adds the footer social heading and hides the newsletter form
 *   - Company column: adds "Invest Today"
 *   - Resources column: "Risk advisory" now links to /risk-advisory
 *   - Helpful Links column: keeps Privacy Policy + Careers only (Terms / Cookie links are removed
 *     from the footer; the policy pages themselves are untouched)
 *   - adds YouTube and X social links when missing
 *
 * Dry run by default (prints the planned changes). Pass --apply to write.
 * Patches BOTH the published and the draft document so Studio matches the live site.
 *
 *   SANITY_API_TOKEN=... node scripts/update-site-settings-v2.mjs            # dry run
 *   SANITY_API_TOKEN=... node scripts/update-site-settings-v2.mjs --apply
 */
import { createClient } from '@sanity/client';
import { randomBytes } from 'node:crypto';

const APPLY = process.argv.includes('--apply');
const PORTAL_URL = 'https://invest.alphaeastafrica.com/';

const client = createClient({
  projectId: '4earmfty',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

const key = () => randomBytes(6).toString('hex');
const customLink = (label, customPath) => ({ _key: key(), _type: 'footerLink', label, linkType: 'custom', customPath });
const norm = (s) => (s ?? '').trim().toLowerCase();

function planPatch(doc) {
  const set = {};
  const notes = [];

  if (!doc.accountButton) {
    set.accountButton = {
      _type: 'ctaButton',
      label: 'Create Account / Login',
      linkType: 'external',
      url: PORTAL_URL,
      variant: 'outline',
      isVisible: true,
    };
    notes.push(`accountButton -> ${PORTAL_URL}`);
  }
  if (doc.socialHeading == null) {
    set.socialHeading = 'Connect With Us';
    notes.push('socialHeading -> "Connect With Us"');
  }
  if (doc.newsletterVisible == null) {
    set.newsletterVisible = false;
    notes.push('newsletterVisible -> false');
  }

  const socials = Array.isArray(doc.socialLinks) ? [...doc.socialLinks] : [];
  let socialsChanged = false;
  for (const [platform, url] of [['YouTube', 'https://www.youtube.com/'], ['X', 'https://x.com/']]) {
    if (!socials.some((s) => s.platform === platform)) {
      socials.push({ _key: key(), _type: 'socialLink', platform, url, isVisible: true });
      notes.push(`socialLinks += ${platform} (${url}) <- placeholder, replace with the real profile URL`);
      socialsChanged = true;
    }
  }
  if (socialsChanged) set.socialLinks = socials;

  if (Array.isArray(doc.footerContent)) {
    let changed = false;
    const columns = doc.footerContent.map((col) => {
      const links = Array.isArray(col.links) ? [...col.links] : [];
      let next = links;

      if (col.title === 'Company') {
        const kept = links.filter((l) => norm(l.label) !== 'our people');
        if (kept.length !== links.length) {
          notes.push('Company: removed "Our People" (not in the design)');
          changed = true;
        }
        next = kept;
      }
      if (col.title === 'Company' && !next.some((l) => norm(l.label) === 'invest today')) {
        next = [customLink('Invest Today', '/invest'), ...next];
        notes.push('Company += Invest Today');
        changed = true;
      }
      if (col.title === 'Resources') {
        next = links.map((l) => {
          if (norm(l.label) === 'risk advisory' && l.customPath !== '/risk-advisory') {
            notes.push('Resources: Risk advisory -> /risk-advisory');
            changed = true;
            return { _key: l._key ?? key(), _type: 'footerLink', label: l.label, linkType: 'custom', customPath: '/risk-advisory' };
          }
          return l;
        });
      }
      if (col.title === 'Helpful Links') {
        const kept = links.filter((l) => !['terms of use', 'cookie policy'].includes(norm(l.label)));
        if (kept.length !== links.length) {
          notes.push(`Helpful Links: removed ${links.length - kept.length} link(s) (Terms of Use / Cookie Policy)`);
          changed = true;
        }
        next = kept;
      }
      return { ...col, links: next };
    });
    // Design order: Company, Resources, Helpful Links (unknown columns keep their place at the end).
    const ORDER = ['company', 'resources', 'helpful links'];
    const rank = (c) => {
      const i = ORDER.indexOf(norm(c.title ?? ''));
      return i === -1 ? ORDER.length : i;
    };
    const sorted = [...columns].sort((a, b) => rank(a) - rank(b));
    if (sorted.some((c, i) => c !== columns[i])) {
      notes.push('footerContent: columns reordered to Company, Resources, Helpful Links');
      changed = true;
    }
    if (changed) set.footerContent = sorted;
  } else {
    notes.push('footerContent not set in the CMS: the site uses the built-in defaults (already match the design)');
  }

  return { set, notes };
}

async function main() {
  console.log(APPLY ? 'MODE: apply\n' : 'MODE: dry run (pass --apply to write)\n');
  const ids = ['siteSettings', 'drafts.siteSettings'];
  const docs = await client.fetch('*[_id in $ids]', { ids });
  if (docs.length === 0) {
    console.log('No siteSettings document found. Nothing to do.');
    return;
  }
  for (const doc of docs) {
    const { set, notes } = planPatch(doc);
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
