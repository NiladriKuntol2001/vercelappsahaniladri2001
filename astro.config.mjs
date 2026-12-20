// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Public pages are pre-built as static HTML. Only the private admin
// (/keystatic and its API) runs on demand as a Vercel function.
export default defineConfig({
  site: 'https://niladrisaha2001.vercel.app',
  output: 'static',
  // The floating dev toolbar only shows in `npm run dev`; hidden so local previews match the live site.
  devToolbar: { enabled: false },
  adapter: vercel(),
  integrations: [
    react(),
    keystatic(),
    sitemap({ filter: (page) => !page.includes('/keystatic') && !page.includes('/letters/') }),
  ],
  vite: { plugins: [tailwindcss()] },
});
