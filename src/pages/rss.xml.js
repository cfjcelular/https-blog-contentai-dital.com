import rss from '@astrojs/rss';

const posts = [
  {
    title: "Grok 5 entra em teste com 10 mil usuários: o que muda para quem usa IA no negócio",
    description: "Um dia depois de abrir o beta, Elon Musk anunciou em 1º de janeiro a expansão do Grok 5 de 1 mil para 10 mil usuários. Veja quem pode testar, o que o modelo promete e por que ainda não é hora de trocar suas ferramentas.",
    link: `${import.meta.env.BASE_URL}blog/grok-5-beta-expande-10-mil-usuarios`,
    pubDate: new Date('2027-01-02'),
  },
  {
    title: "PowerPoint ganha vídeo narrado com Copilot: slides viram MP4 sem gravar sua voz",
    description: "Em liberação desde o fim de dezembro, o novo recurso do PowerPoint usa o Copilot para transformar uma apresentação em vídeo narrado, com roteiro e voz gerados por IA e edição no Clipchamp. Veja quem pode usar, o que conferir antes e os limites.",
    link: `${import.meta.env.BASE_URL}blog/powerpoint-copilot-slides-video-narrado-clipchamp`,
    pubDate: new Date('2026-12-30'),
  },
  {
    title: "Codex Cloud: agora dá para criar e testar app de iPhone pelo próprio celular",
    description: "Anunciado em 28 de dezembro, o novo recurso do Codex Cloud permite descrever um app de iPhone ou iPad, testar uma prévia ao vivo ao lado da conversa e pedir ajustes em texto — sem instalar o Xcode. Veja o que já funciona e o que ainda depende de um Mac.",
    link: `${import.meta.env.BASE_URL}blog/codex-cloud-cria-testa-app-iphone-pelo-celular`,
    pubDate: new Date('2026-12-29'),
  },
  {
    title: "Marco legal da IA fica para fevereiro de 2027: o que muda para pequenos negócios",
    description: "A Câmara adiou para fevereiro de 2027 a votação do PL 2.338/2023, o marco legal da IA. Entenda por que o texto travou, o que ainda pode mudar e como pequenos negócios podem usar esse tempo para se preparar.",
    link: `${import.meta.env.BASE_URL}blog/marco-legal-ia-votacao-fevereiro-2027`,
    pubDate: new Date('2026-12-28'),
  },
  {
    title: "Soberano 2: o Piauí lança uma IA brasileira que lê texto e imagem",
    description: "Lançado em 26 de dezembro, o Soberano 2 é a nova geração da IA pública brasileira do projeto SoberanIA: entende texto e imagem na mesma consulta, lê documentos oito vezes mais longos e chega a órgãos contratantes em janeiro de 2027.",
    link: `${import.meta.env.BASE_URL}blog/soberano-2-ia-brasileira-piaui`,
    pubDate: new Date('2026-12-27'),
  },
  {
    title: "Amazon abre a porta para agentes de IA de compras — e negocia com OpenAI e Meta",
    description: "Depois de bloquear assistentes de outras empresas, a Amazon fez sua primeira parceria com um agente externo e, segundo o Financial Times de 25 de dezembro, conversa com OpenAI e Meta. Veja o que muda para quem vende e compra online.",
    link: `${import.meta.env.BASE_URL}blog/amazon-agentes-ia-compras-openai-meta`,
    pubDate: new Date('2026-12-26'),
  },
  {
    title: "Proton Translate: tradutor com IA gratuito promete não guardar o que você traduz",
    description: "Lançado em 21 de dezembro, o Proton Translate traduz textos, imagens e documentos em 75 idiomas pelo navegador, sem conta para começar, e promete não guardar registros nem usar seu conteúdo para treinar IA.",
    link: `${import.meta.env.BASE_URL}blog/proton-translate-tradutor-ia-privado-gratuito`,
    pubDate: new Date('2026-12-24'),
  },
  {
    title: "ANPD publica agenda para regular a IA generativa: o que muda para pequenos negócios",
    description: "Publicada em 22 de dezembro, a Agenda Regulatória 2027–2028 da ANPD reúne 21 ações sobre IA generativa, chatbots e proteção de dados. Entenda o que já vale, o que vem depois e como se preparar.",
    link: `${import.meta.env.BASE_URL}blog/anpd-agenda-regulatoria-2027-2028-ia-generativa`,
    pubDate: new Date('2026-12-23'),
  },
  {
    title: "Claude Opus 5.6 e Sonnet 5.6: a Anthropic melhora a IA sem aumentar o preço",
    description: "Lançados em 21 de dezembro, os novos Claude Opus 5.6 e Sonnet 5.6 mantêm os preços da geração anterior, e o Sonnet vira o modelo padrão do plano grátis. Veja o que muda para quem usa IA no trabalho e no negócio.",
    link: `${import.meta.env.BASE_URL}blog/claude-opus-sonnet-5-6-anthropic`,
    pubDate: new Date('2026-12-22'),
  },
  {
    title: "NVIDIA lança o NOCA: um freio de segurança para agentes de IA que usam o computador",
    description: "Apresentado em 18 de dezembro, o NOCA é um kit aberto da NVIDIA com cinco controles fora do modelo para limitar o que um agente de IA pode fazer ao clicar, digitar e navegar por você.",
    link: `${import.meta.env.BASE_URL}blog/nvidia-noca-agentes-ia-seguranca-computador`,
    pubDate: new Date('2026-12-21'),
  },
  {
    title: "ChatGPT for Marketing: a OpenAI quer juntar sua campanha inteira em um só lugar",
    description: "Lançado em 18 de dezembro, o ChatGPT for Marketing aprende o jeito da sua marca e se conecta a quase 50 ferramentas de pesquisa, design, vídeo e e-mail. Veja o que muda para pequenos negócios.",
    link: `${import.meta.env.BASE_URL}blog/chatgpt-for-marketing-pequenos-negocios`,
    pubDate: new Date('2026-12-20'),
  },
  {
    title: "Google, OpenAI e Meta lançam modelos de IA no mesmo dia: o que muda para quem usa no negócio",
    description: "Em 18 de dezembro, Google, OpenAI e Meta apresentaram modelos novos com focos diferentes: custo menor, voz com vídeo ao vivo e IA rodando no próprio computador. Entenda o que cada um significa na prática.",
    link: `${import.meta.env.BASE_URL}blog/google-openai-meta-novos-modelos-ia`,
    pubDate: new Date('2026-12-19'),
  },
  {
    title: "Claro estreia atendimento por agente de IA: o que muda para clientes e pequenos negócios",
    description: "Clientes da Claro poderão usar o Muse, agente de IA da Meta, para agendar visita técnica e pedir roaming internacional. Entenda como funciona e o que pequenos negócios podem aprender com essa mudança.",
    link: `${import.meta.env.BASE_URL}blog/claro-muse-agente-ia-atendimento`,
    pubDate: new Date('2026-12-18'),
  },
  {
    title: "Marco legal da IA avança na Câmara: o que muda para quem usa IA no negócio",
    description: "A Câmara aprovou a urgência do PL 2.338/2023, que cria regras para a inteligência artificial no Brasil. Entenda o que já foi decidido, o que ainda falta e como pequenos negócios podem se preparar.",
    link: `${import.meta.env.BASE_URL}blog/marco-legal-ia-camara-urgencia`,
    pubDate: new Date('2026-12-17'),
  },
  {
    title: "Serasa Empresas: IA para cuidar do caixa e da cobrança pelo celular",
    description: "O novo aplicativo Serasa Empresas reúne agentes de IA para fluxo de caixa e cobrança, explicação do Score PJ e negociação de dívidas do CNPJ em um só lugar.",
    link: `${import.meta.env.BASE_URL}blog/serasa-empresas-ia-pequenos-negocios`,
    pubDate: new Date('2026-12-16'),
  },
  {
    title: "Skydive: o ChatGPT agora opera seu computador por voz",
    description: "A OpenAI apresentou o Skydive, recurso que faz o ChatGPT ver a tela e executar tarefas no Mac com instruções por voz ou texto.",
    link: `${import.meta.env.BASE_URL}blog/skydive-chatgpt-opera-computador`,
    pubDate: new Date('2026-12-16'),
  },
  {
    title: "ChatGPT-5: O Que Esperar da Próxima Geração de IA",
    description: "Descubra as principais novidades e melhorias que o ChatGPT-5 promete trazer para o mundo da inteligência artificial.",
    link: `${import.meta.env.BASE_URL}blog/chatgpt-5-proxima-geracao`,
    pubDate: new Date('2025-01-15'),
  },
  {
    title: "IA na Medicina: Revolucionando Diagnósticos em 2025",
    description: "Como a inteligência artificial está transformando o setor de saúde e melhorando a precisão dos diagnósticos médicos.",
    link: `${import.meta.env.BASE_URL}blog/ia-medicina-diagnosticos-2025`,
    pubDate: new Date('2025-01-10'),
  },
  {
    title: "Automação Inteligente: O Futuro do Trabalho",
    description: "Explore como a IA está redefinindo o mercado de trabalho e quais profissões serão mais impactadas.",
    link: `${import.meta.env.BASE_URL}blog/automacao-inteligente-futuro-trabalho`,
    pubDate: new Date('2025-01-08'),
  },
  {
    title: "Machine Learning: Algoritmos que Estão Mudando o Mundo",
    description: "Entenda os principais algoritmos de ML e como eles estão sendo aplicados em diferentes indústrias.",
    link: `${import.meta.env.BASE_URL}blog/machine-learning-algoritmos-mudando-mundo`,
    pubDate: new Date('2025-01-05'),
  },
  {
    title: "Deep Learning: Redes Neurais e Visão Computacional",
    description: "Explore as aplicações mais avançadas de deep learning em reconhecimento de imagens e processamento visual.",
    link: `${import.meta.env.BASE_URL}blog/deep-learning-redes-neurais-visao-computacional`,
    pubDate: new Date('2025-01-03'),
  },
  {
    title: "Ética em IA: Desafios e Responsabilidades",
    description: "Discussão sobre os dilemas éticos da inteligência artificial e como desenvolver IA responsável.",
    link: `${import.meta.env.BASE_URL}blog/etica-ia-desafios-responsabilidades`,
    pubDate: new Date('2025-01-01'),
  }
];

export function GET(context) {
  return rss({
    title: 'IA Trends Blog',
    description: 'Descubra as últimas tendências em inteligência artificial, machine learning e tecnologia.',
    site: new URL(import.meta.env.BASE_URL, context.site),
    items: posts.map(post => ({
      title: post.title,
      description: post.description,
      link: post.link,
      pubDate: post.pubDate,
    })),
    customData: `<language>pt-BR</language>`,
  });
}