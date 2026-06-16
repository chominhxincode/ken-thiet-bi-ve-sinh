import { NextResponse } from 'next/server';
import { dataService } from '@/services/dataService';

export async function GET() {
  const [categories, products, combos, posts] = await Promise.all([
    dataService.getCategories(),
    dataService.getProducts(),
    dataService.getCombos(),
    dataService.getPosts(),
  ]);

  const domain = 'http://localhost:3000'; // Replace with production URL on deploy
  const lastMod = new Date().toISOString().split('T')[0];

  const staticPages = [
    '',
    '/san-pham',
    '/combo',
    '/du-an',
    '/blog',
    '/gioi-thieu',
    '/lien-he',
    '/chinh-sach-bao-hanh',
    '/chinh-sach-doi-tra',
    '/chinh-sach-van-chuyen',
  ];

  let xml = '<?xml version="1.0" encoding="UTF-8"?>';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

  // 1. Static Pages
  staticPages.forEach(path => {
    xml += `
      <url>
        <loc>${domain}${path}</loc>
        <lastmod>${lastMod}</lastmod>
        <changefreq>daily</changefreq>
        <priority>${path === '' ? '1.0' : '0.8'}</priority>
      </url>
    `;
  });

  // 2. Categories
  categories.forEach(cat => {
    xml += `
      <url>
        <loc>${domain}/san-pham?category=${cat.slug}</loc>
        <lastmod>${lastMod}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.7</priority>
      </url>
    `;
  });

  // 3. Products
  products.forEach(p => {
    xml += `
      <url>
        <loc>${domain}/san-pham/${p.slug}</loc>
        <lastmod>${lastMod}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.7</priority>
      </url>
    `;
  });

  // 4. Combos
  combos.forEach(c => {
    xml += `
      <url>
        <loc>${domain}/combo/${c.slug}</loc>
        <lastmod>${lastMod}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.7</priority>
      </url>
    `;
  });

  // 5. Posts
  posts.forEach(p => {
    xml += `
      <url>
        <loc>${domain}/blog/${p.slug}</loc>
        <lastmod>${lastMod}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.6</priority>
      </url>
    `;
  });

  xml += '</urlset>';

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
