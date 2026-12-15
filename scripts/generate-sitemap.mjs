import fs from 'fs';
import path from 'path';

const BASE_URL = 'https://www.devstudio.co.ke';
const OUTPUT_DIR = path.resolve('dist/public');
const SITEMAP_PATH = path.join(OUTPUT_DIR, 'sitemap.xml');

const routes = [
  { url: '/', changefreq: 'weekly', priority: 1.0 },
  { url: '/pricing', changefreq: 'monthly', priority: 0.8 },
  // Add new pages here as they're created
  // { url: '/services/web-design', changefreq: 'monthly', priority: 0.7 },
  // { url: '/services/ecommerce', changefreq: 'monthly', priority: 0.7 },
  // { url: '/services/web-apps', changefreq: 'monthly', priority: 0.7 },
  // { url: '/portfolio', changefreq: 'weekly', priority: 0.7 },
  // { url: '/blog', changefreq: 'weekly', priority: 0.6 },
  // { url: '/contact', changefreq: 'yearly', priority: 0.5 },
  // { url: '/faq', changefreq: 'monthly', priority: 0.5 },
];

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];

  const urlEntries = routes.map(route => `  <url>
    <loc>${BASE_URL}${route.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries}
</urlset>`;

  fs.writeFileSync(SITEMAP_PATH, sitemap);
  console.log(`✅ Sitemap generated at ${SITEMAP_PATH}`);
  console.log(`📄 ${routes.length} URLs included`);
}

generateSitemap();