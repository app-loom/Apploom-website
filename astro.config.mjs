import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://apploomtech.com',
  outDir: './dist',
  integrations: [icon()],
});
