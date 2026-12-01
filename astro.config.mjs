import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://strategictransformations.net',
  output: 'static',
  // /bootcamp/ is hidden, not deleted (source parked at src/pages/bootcamp/_index.astro).
  // The redirect page Astro generates includes a meta refresh and noindex.
  // /strategic-reset/ and its quiz are hidden the same way until the SRI is revamped.
  redirects: {
    '/bootcamp': '/speaking-training/',
    '/strategic-reset': '/',
    '/strategic-reset/quiz': '/',
    // Leader Coaching Circle was renamed Leader Readiness Circle on Dec 1, 2026.
    '/coaching-circle': '/readiness-circle/',
  },
  integrations: [
    tailwind(),
    // /ai-starter-lab/lab/ lives in public/ as a standalone file, so the sitemap never sees it.
    sitemap({ filter: (page) => !page.includes('/bootcamp') && !page.includes('/coaching-circle') && !page.includes('/strategic-reset') && !page.includes('/thank-you') && !page.includes('/ai-starter-lab/thanks') }),
  ],
});
