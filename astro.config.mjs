// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://cfjcelular.github.io',
  base: '/https-blog-contentai-dital.com/',
  integrations: [],
  build: {
    format: 'file'
  },
  output: 'static'
});