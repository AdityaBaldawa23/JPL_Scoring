import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { BRAND, brandFull, brandShort, loaderPartners, studioCredit } from '@cricket/shared';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Top of the launch loader: the partners flagged `loader: true` in packages/shared/src/partners.js
// (title sponsor + organiser), each in an equal white tile, then "Presents". Empty if none.
function partnersHtml() {
  const list = loaderPartners();
  if (!list.length) return '';
  const tiles = list.map((p) => `<figure class="boot-partner"><span class="boot-tile">${p.logo
    ? `<img src="/${esc(p.logo)}" alt="${esc(p.name)}" width="116" height="116" />`
    : `<span class="boot-tile-name">${esc(p.name)}</span>`}</span><figcaption>${esc(p.designation)}</figcaption></figure>`).join('');
  return `<div class="boot-partners">${tiles}</div><p class="boot-presents">Presents</p>`;
}

const preloadHtml = () => loaderPartners().filter((p) => p.logo)
  .map((p) => `<link rel="preload" as="image" href="/${esc(p.logo)}" />`).join('\n    ');

// Fills the %BRAND_*% placeholders of index.html (the launch loader, title, meta) from the
// central branding and partners config.
const brandHtml = {
  name: 'brand-html',
  transformIndexHtml: (html) => html
    .replaceAll('%BRAND_PARTNERS%', partnersHtml())
    .replaceAll('%BRAND_PRELOAD%', preloadHtml())
    .replaceAll('%BRAND_FULL%', esc(brandFull()))
    .replaceAll('%BRAND_SHORT%', esc(brandShort()))
    .replaceAll('%BRAND_NAME%', esc(BRAND.name))
    .replaceAll('%BRAND_SEASON%', String(BRAND.season))
    .replaceAll('%BRAND_LOGO%', BRAND.logo)
    .replaceAll('%BRAND_PRIMARY%', BRAND.primaryColor)
    .replaceAll('%BRAND_LAUNCH_BG%', BRAND.launchBackground)
    .replaceAll('%BRAND_CREDIT%', esc(studioCredit())),
};

const api = process.env.VITE_DEV_API || 'http://localhost:4000';

export default defineConfig({
  plugins: [react(), tailwindcss(), brandHtml],
  server: {
    port: 5173,
    proxy: {
      '/api': api,
      '/socket.io': { target: api, ws: true },
    },
  },
  build: { sourcemap: false, chunkSizeWarningLimit: 600 },
});
