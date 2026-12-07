/**
 * render.mjs: renders 1200x630 Open Graph cards (and site icons) with the
 * locally installed headless Chrome. No extra dependencies.
 *
 *   node scripts/og/render.mjs            # renders every card into scripts/og/out/
 *
 * Also writes public/og-default.png (the home card).
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { OG_CARDS, SITE_URL } from '../seo-content.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../..');
const out = resolve(here, 'out');
const fonts = resolve(root, 'src/assets/fonts/Benton-Sans');
const images = resolve(root, 'src/assets/images');
const logos = resolve(root, 'src/assets/logos');
const CHROME = process.env.CHROME_BIN ?? '/usr/bin/google-chrome';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const url = (p) => pathToFileURL(p).href;

const cardHtml = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:B;src:url('${url(`${fonts}/BentonSans-Bold.ttf`)}');font-weight:700}
@font-face{font-family:B;src:url('${url(`${fonts}/BentonSans-Regular.ttf`)}');font-weight:400}
@font-face{font-family:B;src:url('${url(`${fonts}/BentonSans-Medium.ttf`)}');font-weight:500}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;font-family:B,sans-serif;color:#fff;
  background:linear-gradient(135deg,#005b5c 0%,#002e2e 100%);position:relative}
.photo{position:absolute;right:0;top:0;width:660px;height:630px;opacity:.9;
  background:url('${c.image ? url(`${images}/${c.image}`) : ''}') center/cover;
  -webkit-mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.55) 30%,#000 62%);
  mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.55) 30%,#000 62%)}
.logo{position:absolute;left:72px;top:40px;height:54px}
.copy{position:absolute;left:72px;top:124px;width:640px}
.kicker{color:#b0de96;font-weight:700;font-size:22px;letter-spacing:.16em;text-transform:uppercase;margin-bottom:22px}
h1{font-weight:700;font-size:${c.headline.length > 40 ? 52 : 60}px;line-height:1.1;letter-spacing:-.01em}
.sub{margin-top:24px;font-size:26px;line-height:1.35;color:rgba(255,255,255,.82);font-weight:400}
.cta{display:inline-block;margin-top:30px;background:#b0de96;color:#002e2e;padding:13px 30px;border-radius:999px;font-weight:700;font-size:24px;letter-spacing:.06em;text-transform:uppercase}
.foot{position:absolute;left:72px;bottom:46px;font-size:22px;font-weight:500;color:#b0de96;letter-spacing:.04em}
.bar{position:absolute;left:0;bottom:0;width:1200px;height:8px;background:#b0de96}
</style></head><body>
${c.image ? '<div class="photo"></div>' : ''}
<img class="logo" src="${url(`${logos}/white.png`)}" alt="">
<div class="copy"><div class="kicker">${esc(c.kicker)}</div><h1>${esc(c.headline)}</h1>${c.sub ? `<div class="sub">${esc(c.sub)}</div>` : ''}<div class="cta">${esc(c.cta)} &rarr;</div></div>
<div class="foot">${SITE_URL.replace('https://', '')}</div><div class="bar"></div>
</body></html>`;

const shot = (htmlPath, png, w, h, transparent = false) => {
  execFileSync(
    CHROME,
    [
      '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
      '--allow-file-access-from-files', '--force-device-scale-factor=1',
      ...(transparent ? ['--default-background-color=00000000'] : []),
      `--window-size=${w},${h}`, '--virtual-time-budget=4000',
      `--screenshot=${png}`, url(htmlPath),
    ],
    { stdio: 'ignore' },
  );
  if (!existsSync(png)) throw new Error(`Chrome did not write ${png}`);
};

mkdirSync(out, { recursive: true });
for (const [key, card] of Object.entries(OG_CARDS)) {
  const html = resolve(out, `${key}.html`);
  writeFileSync(html, cardHtml(card));
  shot(html, resolve(out, `og-${key}.png`), 1200, 630);
  console.log('rendered og-%s.png', key);
}
copyFileSync(resolve(out, 'og-home.png'), resolve(root, 'public/og-default.png'));
