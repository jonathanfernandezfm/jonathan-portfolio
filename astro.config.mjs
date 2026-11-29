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
  // third-party stylesheet, and the display font for the H1 can be preloaded.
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
      {
        provider: fontProviders.google(),
        name: 'Bricolage Grotesque',
        cssVariable: '--font-bricolage',
        weights: ['600 800'],
        styles: ['normal'],
        subsets: ['latin'],
        fallbacks: ['system-ui', 'sans-serif'],
        options: { experimental: { variableAxis: { opsz: [['12', '96']] } } },
      },
    ],
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
