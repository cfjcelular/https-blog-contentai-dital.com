export async function GET() {
  const baseUrl = 'https://ia-trends-blog.netlify.app';
  
  const posts = [
    {
      slug: 'chatgpt-5-proxima-geracao',
      lastmod: '2025-01-15'
    },
    {
      slug: 'ia-medicina-diagnosticos-2025',
      lastmod: '2025-01-10'
    },
    {
      slug: 'automacao-inteligente-futuro-trabalho',
      lastmod: '2025-01-08'
    }
  ];

  const staticPages = [
    { url: '', lastmod: '2025-01-15', priority: '1.0' },
    { url: '/blog', lastmod: '2025-01-15', priority: '0.9' },
    { url: '/categorias', lastmod: '2025-01-15', priority: '0.8' },
    { url: '/sobre', lastmod: '2025-01-15', priority: '0.7' },
    { url: '/privacidade', lastmod: '2025-01-15', priority: '0.5' }
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticPages.map(page => `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <priority>${page.priority}</priority>
  </url>`).join('')}
  ${posts.map(post => `
  <url>
    <loc>${baseUrl}/blog/${post.slug}</loc>
    <lastmod>${post.lastmod}</lastmod>
    <priority>0.8</priority>
  </url>`).join('')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}