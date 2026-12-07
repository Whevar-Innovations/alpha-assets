# Developer notes: content migration scripts

The editors manage the site only from the Studio (see `docs/studio-manual/index.html`), so these scripts are
**optional** shortcuts for a developer who wants to apply the v2 design content in bulk instead of by hand.

All scripts are in `studio/scripts/`. Each one is a dry run by default (prints what it would change) and only
writes with `--apply`. They need a write token: `export SANITY_API_TOKEN=...` (sanity.io/manage → API → Tokens).
Never commit the token.

| Script | Effect |
| --- | --- |
| `node scripts/update-site-settings-v2.mjs` | Account button, social heading, YouTube/X links (placeholder URLs), footer: "Invest Today" added, "Our People" / Terms / Cookie links removed, Risk advisory -> `/risk-advisory`, columns ordered Company / Resources / Helpful Links |
| `node scripts/migrate-home-logo-groups.mjs` | Copies the legacy partner logos into the two-column Regulators / Partners fields |
| `node scripts/update-service-ctas-v2.mjs` | Seeds each service's call to action; renames the Pension title to "(Coming Soon)" |
| `npx sanity exec scripts/seed-risk-advisory.ts --with-user-token` | Creates the Risk Advisory page with the approved copy (only if missing) |
| `node scripts/sync-team-from-design.mjs <about.html>` | Compares team names, roles and bios with the design mockup and fixes differences |

Published and `drafts.` documents are both patched. Review the dry-run output before `--apply`.
