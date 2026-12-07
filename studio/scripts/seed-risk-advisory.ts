/**
 * seed-risk-advisory.ts
 *
 * Creates the Risk Advisory page document from the approved design copy (the same text the site
 * uses as its built-in default). Uses createIfNotExists, so it NEVER overwrites edits made in Studio.
 * After running it, upload the fact sheet PDF in Studio (Risk Advisory > Key Risks & Fact Sheet).
 *
 *   cd studio && npx sanity exec scripts/seed-risk-advisory.ts --with-user-token
 */
import { getCliClient } from 'sanity/cli';
import { riskAdvisoryDefaults } from '../../src/sanity/defaults/riskAdvisory';

const client = getCliClient({ apiVersion: '2024-01-01' });

const withKeys = <T extends object>(items: T[] | undefined, prefix: string) =>
  (items ?? []).map((item, index) => ({ _key: `${prefix}-${String(index + 1)}`, isVisible: true, ...item }));

const {
  glanceItems,
  keyRisks,
  manageItems,
  steps,
  ...rest
} = riskAdvisoryDefaults;

const doc = {
  ...rest,
  _id: 'riskAdvisoryPage',
  _type: 'riskAdvisoryPage',
  glanceItems: withKeys(glanceItems, 'glance').map((i) => ({ _type: 'riskPoint', ...i })),
  keyRisks: withKeys(keyRisks, 'risk').map((i) => ({ _type: 'riskPoint', ...i })),
  manageItems: withKeys(manageItems, 'manage').map((i) => ({
    _type: 'featureItem',
    ...i,
    icon: { _type: 'iconPicker', name: i.icon?.name },
  })),
  steps: withKeys(steps, 'step').map((i) => ({ _type: 'riskPoint', ...i })),
};

async function main(): Promise<void> {
  const result = await client.createIfNotExists(doc);
  const existed = result._createdAt !== result._updatedAt;
  console.log(existed ? 'riskAdvisoryPage already exists, left untouched.' : 'riskAdvisoryPage created.');
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
