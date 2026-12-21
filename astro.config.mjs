// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://jonathanfernandezfm.com',
  server: { port: 4000 },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  // Fonts are downloaded at build time and served from this domain: no render-blocking
  // third-party stylesheet, and the body font can be preloaded.
  experimental: {
    fonts: [
      {
        provider: fontProviders.google(),
        name: 'Atkinson Hyperlegible',
        cssVariable: '--font-atkinson',
        weights: [400, 700],
        styles: ['normal', 'italic'],
        subsets: ['latin'],
        fallbacks: ['system-ui', 'sans-serif'],
      },
    ],
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
