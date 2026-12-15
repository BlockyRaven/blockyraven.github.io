// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages:
//  - Repo named "<user>.github.io" or a custom domain → BASE_PATH="/" (default).
//  - Any other repo name, e.g. "landing" → BASE_PATH="/landing/".
// The deploy workflow sets both from the repository automatically.
const site = process.env.SITE_URL || 'https://blockyraven.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
