// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://hieuhm2.github.io',
  // Các trang riêng của bản cũ
  redirects: {
    '/research': '/#publications',
    '/work': '/#experience',
    '/projects': '/#projects',
    '/contact': '/',
  },
});
