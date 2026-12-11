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
    // Dec 5, 2026 business model update: old structural-burnout positioning pages are hidden, not deleted.
    // Source is parked with a leading underscore (e.g. src/pages/structural-burnout/_services.astro).
    '/structural-burnout': '/services/',
    '/structural-burnout/services': '/services/',
    '/structural-burnout/fractional-lane': '/services/',
    '/structural-burnout/briefing': '/contact/',
    '/recalibration-course': '/books/',
    '/management-assessment': '/',
    // Dec 8, 2026: the Investor Hub is hidden (source parked at src/pages/structural-burnout/_pitch.astro).
    '/structural-burnout/pitch': '/',
  },
  integrations: [
    tailwind(),
    // /ai-starter-lab/lab/ lives in public/ as a standalone file, so the sitemap never sees it.
    sitemap({
      filter: (page) => ![
        '/bootcamp', '/coaching-circle', '/strategic-reset', '/thank-you', '/ai-starter-lab/thanks',
        // Hidden or not client-facing (Dec 5, 2026).
        '/structural-burnout/services', '/structural-burnout/fractional-lane', '/structural-burnout/briefing',
        '/structural-burnout/pitch', '/recalibration-course', '/management-assessment', '/mogul-ops',
      ].some((path) => page.includes(path)) && !page.endsWith('/structural-burnout/'),
    }),
  ],
});
