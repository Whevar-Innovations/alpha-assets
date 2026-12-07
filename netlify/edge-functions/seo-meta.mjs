// Thin shim: the logic lives in strict TypeScript at src/edge/seoMeta.ts.
import { handleSeoMeta } from '../../src/edge/seoMeta.ts';

export default (request, context) => handleSeoMeta(request, context);

export const config = {
  path: '/*',
  excludedPath: ['/studio/*', '/assets/*', '/sitemap.xml', '/*.*'],
};
