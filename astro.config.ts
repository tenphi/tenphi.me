import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { tastyIntegration } from '@tenphi/tasty/ssr/astro';
import { tastyCodeTheme } from './src/lib/shiki-theme';
import type { LanguageRegistration } from 'shiki';
import { readdirSync, readFileSync } from 'node:fs';
import tastyGrammar from './src/lib/tasty.tmLanguage.json';

const tastyLang = {
  ...tastyGrammar,
  name: 'tasty',
  injectTo: ['source.tsx', 'source.ts', 'source.js', 'source.jsx'],
} as unknown as LanguageRegistration;

// Draft posts get a page, for review, but stay out of the sitemap.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const draftPaths = readdirSync(blogDir)
  .filter((file) => /^[^_].*\.mdx?$/.test(file))
  .filter((file) =>
    /^draft:\s*true\s*$/m.test(
      readFileSync(new URL(file, blogDir), 'utf8').split(/^---\s*$/m)[1] ?? '',
    ),
  )
  .map((file) => `/blog/${file.replace(/\.mdx?$/, '')}/`);

export default defineConfig({
  site: 'https://tenphi.me',
  server: { host: '0.0.0.0' },
  vite: {
    // Discover the lazy router's dependencies up front in dev, so its first
    // import doesn't trigger Vite's dependency-optimization page reload.
    optimizeDeps: {
      include: [
        'astro/virtual-modules/transitions-router.js',
        'astro/virtual-modules/transitions-types.js',
        'astro/virtual-modules/transitions-events.js',
        'astro/virtual-modules/transitions-swap-functions.js',
      ],
    },
    server: {
      watch: {
        useFsEvents: false,
        usePolling: true,
      },
    },
  },
  markdown: {
    shikiConfig: {
      theme: tastyCodeTheme,
      langs: [tastyLang],
    },
  },
  integrations: [
    react(),
    mdx(),
    tastyIntegration({ islands: false, css: { mode: 'extract' } }),
    sitemap({
      filter: (page) => !draftPaths.some((path) => page.endsWith(path)),
    }),
  ],
});
