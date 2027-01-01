// @ts-check
import mdx from '@astrojs/mdx';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://mzmiguel.com',
  integrations: [mdx()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-display',
      fallbacks: ['serif'],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2',
            ],
            weight: '200 800',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Figtree',
      cssVariable: '--font-body',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2',
            ],
            weight: '300 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
