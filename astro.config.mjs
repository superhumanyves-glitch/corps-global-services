// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// DEMO-SCHAKELAAR
// De GitHub Actions-workflow bouwt met DEMO_PAGES=1: de site komt dan op
// https://superhumanyves-glitch.github.io/corps-global-services/ en krijgt
// een noindex-tag (zodat Google de demo niet indexeert).
// Zonder die variabele (lokaal en straks bij de echte hosting) geldt het
// productie-domein hieronder.
const demoPages = process.env.DEMO_PAGES === '1';

// LET OP: vervang deze URL door het echte domein zodra dat bekend is.
// De URL wordt gebruikt voor canonical-tags, sitemap.xml en Open Graph.
export default defineConfig({
  site: demoPages
    ? 'https://superhumanyves-glitch.github.io'
    : 'https://www.corpsglobalservices.nl',
  base: demoPages ? '/corps-global-services' : '/',
  trailingSlash: 'never',
  integrations: [sitemap()],
  build: {
    // CSS inline in de HTML = geen render-blocking request = snellere LCP
    inlineStylesheets: 'always',
  },
});
