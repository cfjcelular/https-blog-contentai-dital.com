export async function GET() {
  const baseUrl = 'https://cfjcelular.github.io/https-blog-contentai-dital.com';
  
  const posts = [
    {
      slug: 'grok-5-beta-expande-10-mil-usuarios',
      lastmod: '2027-01-02'
    },
    {
      slug: 'powerpoint-copilot-slides-video-narrado-clipchamp',
      lastmod: '2026-12-30'
    },
    {
      slug: 'codex-cloud-cria-testa-app-iphone-pelo-celular',
      lastmod: '2026-12-29'
    },
    {
      slug: 'marco-legal-ia-votacao-fevereiro-2027',
      lastmod: '2026-12-28'
    },
    {
      slug: 'soberano-2-ia-brasileira-piaui',
      lastmod: '2026-12-27'
    },
    {
      slug: 'amazon-agentes-ia-compras-openai-meta',
      lastmod: '2026-12-26'
    },
    {
      slug: 'proton-translate-tradutor-ia-privado-gratuito',
      lastmod: '2026-12-24'
    },
    {
      slug: 'anpd-agenda-regulatoria-2027-2028-ia-generativa',
      lastmod: '2026-12-23'
    },
    {
      slug: 'claude-opus-sonnet-5-6-anthropic',
      lastmod: '2026-12-22'
    },
    {
      slug: 'nvidia-noca-agentes-ia-seguranca-computador',
      lastmod: '2026-12-21'
    },
    {
      slug: 'chatgpt-for-marketing-pequenos-negocios',
      lastmod: '2026-12-20'
    },
    {
      slug: 'google-openai-meta-novos-modelos-ia',
      lastmod: '2026-12-19'
    },
    {
      slug: 'claro-muse-agente-ia-atendimento',
      lastmod: '2026-12-18'
    },
    {
      slug: 'marco-legal-ia-camara-urgencia',
      lastmod: '2026-12-17'
    },
    {
      slug: 'serasa-empresas-ia-pequenos-negocios',
      lastmod: '2026-12-16'
    },
    {
      slug: 'skydive-chatgpt-opera-computador',
      lastmod: '2026-12-16'
    },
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
    },
    {
      slug: 'machine-learning-algoritmos-mudando-mundo',
      lastmod: '2025-01-05'
    },
    {
      slug: 'deep-learning-redes-neurais-visao-computacional',
      lastmod: '2025-01-03'
    },
    {
      slug: 'etica-ia-desafios-responsabilidades',
      lastmod: '2025-01-01'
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