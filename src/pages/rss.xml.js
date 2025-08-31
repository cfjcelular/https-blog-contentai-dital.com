import rss from '@astrojs/rss';

const posts = [
  {
    title: "ChatGPT-5: O Que Esperar da Próxima Geração de IA",
    description: "Descubra as principais novidades e melhorias que o ChatGPT-5 promete trazer para o mundo da inteligência artificial.",
    link: "/blog/chatgpt-5-proxima-geracao",
    pubDate: new Date('2025-01-15'),
  },
  {
    title: "IA na Medicina: Revolucionando Diagnósticos em 2025",
    description: "Como a inteligência artificial está transformando o setor de saúde e melhorando a precisão dos diagnósticos médicos.",
    link: "/blog/ia-medicina-diagnosticos-2025",
    pubDate: new Date('2025-01-10'),
  },
  {
    title: "Automação Inteligente: O Futuro do Trabalho",
    description: "Explore como a IA está redefinindo o mercado de trabalho e quais profissões serão mais impactadas.",
    link: "/blog/automacao-inteligente-futuro-trabalho",
    pubDate: new Date('2025-01-08'),
  }
];

export function GET(context) {
  return rss({
    title: 'IA Trends Blog',
    description: 'Descubra as últimas tendências em inteligência artificial, machine learning e tecnologia.',
    site: context.site,
    items: posts.map(post => ({
      title: post.title,
      description: post.description,
      link: post.link,
      pubDate: post.pubDate,
    })),
    customData: `<language>pt-BR</language>`,
  });
}