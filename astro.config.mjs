// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://ia-trends-blog.netlify.app',
  integrations: [],
  build: {
    format: 'file'
  },
  output: 'static'
});