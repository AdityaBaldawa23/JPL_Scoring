import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { brandShort } from '@cricket/shared';

// Page title from the central branding config.
const brandHtml = { name: 'brand-html', transformIndexHtml: (html) => html.replaceAll('%BRAND_SHORT%', brandShort()) };

const api = process.env.VITE_DEV_API || 'http://localhost:4000';

export default defineConfig({
  base: '/admin/',
  plugins: [react(), tailwindcss(), brandHtml],
  server: {
    port: 5174,
    proxy: { '/api': api, '/socket.io': { target: api, ws: true } },
  },
});
