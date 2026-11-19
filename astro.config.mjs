import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

const oldServicePages = [
  'automation',
  'custom-cms-development',
  'custom-web-development',
  'e-commerce-Development',
  'erp-solutions',
  'mobile-app-development',
  'tech-consulting',
  'ui-ux-design-and-engineering',
];

export default defineConfig({
  site: 'https://apploomtech.com',
  outDir: './dist',
  integrations: [icon()],
  // Addresses from the previous site
  redirects: {
    '/aboutus': '/about',
    '/our-works': '/case-studies',
    '/resources/blog': '/',
    '/resources/price': '/contact',
    ...Object.fromEntries(oldServicePages.map((slug) => [`/services/${slug}`, '/services'])),
  },
});
