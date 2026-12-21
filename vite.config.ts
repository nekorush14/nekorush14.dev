/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analog, { type PrerenderContentFile } from '@analogjs/platform';
import angular from '@analogjs/vite-plugin-angular';
import nitro from '@analogjs/vite-plugin-nitro';
import tailwindcss from '@tailwindcss/vite';

// https://vitejs.dev/config/
export default defineConfig(() => ({
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
  },
  plugins: [
    analog({
      content: {
        highlighter: 'shiki',
        shikiOptions: {
          highlight: {
            // Use tokyo-night theme for both light and dark modes
            theme: 'tokyo-night',
            // Add data-language attribute to pre element
            transformers: [
              {
                name: 'add-language-attribute',
                pre(node) {
                  // Add data-language attribute with the language name
                  node.properties['data-language'] = this.options.lang || 'code';
                },
              },
            ],
          },
          highlighter: {
            // Add tokyo-night theme
            additionalThemes: ['tokyo-night'],
          },
        },
      },
      prerender: {
        routes: async () => [
          '/',
          '/blog',
          '/privacy',
          {
            contentDir: 'src/content/blog',
            // Skip files without a slug (e.g. .keep) so no /blog/undefined page is generated
            transform: (file: PrerenderContentFile) => {
              const slug = file.attributes['slug'];
              return typeof slug === 'string' && slug !== '' ? `/blog/${slug}` : false;
            },
          },
        ],
      },
      ssr: true,
    }),
    angular(),
    nitro(),
    tailwindcss(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['**/*.spec.ts'],
    reporters: ['default'],
  },
}));
