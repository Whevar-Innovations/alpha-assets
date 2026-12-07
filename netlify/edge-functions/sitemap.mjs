// Thin shim: the logic lives in strict TypeScript at src/edge/sitemap.ts.
import { handleSitemap } from '../../src/edge/sitemap.ts';

export default () => handleSitemap();

export const config = { path: '/sitemap.xml' };
