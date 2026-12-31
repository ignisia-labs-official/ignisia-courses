import { defineConfig } from 'astro/config';

// Static output only. No adapter, no backend, no runtime AI service.
export default defineConfig({
  output: 'static',
  outDir: './dist',
  site: 'https://ignisia-courses.pages.dev',
  build: {
    format: 'directory',
  },
});
