# IA Trends Blog - Sistema Automatizado

Blog moderno e otimizado para SEO sobre tendências em inteligência artificial.

## 🚀 Como Adicionar Novos Posts

### Método Automático (Recomendado)

1. **Edite o arquivo `src/data/posts.js`**
2. **Adicione um novo objeto no array `posts`:**

```javascript
{
  title: "Título do Seu Post",
  description: "Descrição breve do post para SEO",
  slug: "titulo-do-seu-post", // URL amigável
  category: "IA Generativa", // ou "IA em Saúde", "Automação", etc.
  publishDate: "2025-01-20", // Formato YYYY-MM-DD
  readTime: "8 min",
  image: "https://images.pexels.com/photos/XXXXXX/pexels-photo-XXXXXX.jpeg",
  tags: ["Tag1", "Tag2", "Tag3"],
  featured: true // true para aparecer na home
}
```

3. **Crie o arquivo do post em `src/pages/blog/[slug].astro`**

### Categorias Disponíveis
- IA Generativa
- IA em Saúde  
- Automação
- Machine Learning
- Deep Learning
- Ética em IA

## 📧 Configurações de Contato

Edite suas informações em `src/data/config.js`:

```javascript
contact: {
  email: "clodoaldofsj123@gmail.com",
  phone: "+55 (11) 960637264",
  whatsapp: "+5511978539523",
  address: "Sua Cidade, Estado"
}
```

## 🎨 Estrutura do Projeto

```
src/
├── data/
│   ├── posts.js      # Todos os posts (EDITE AQUI)
│   └── config.js     # Configurações do site
├── pages/
│   ├── index.astro   # Página inicial
│   ├── blog/         # Posts individuais
│   ├── categoria/    # Páginas de categoria
│   └── ...
└── layouts/
    ├── Layout.astro     # Layout principal
    └── BlogLayout.astro # Layout para posts
```

## 🔧 Comandos

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview da build
```

## 📈 SEO Otimizado

✅ Meta tags dinâmicas
✅ Schema markup para artigos
✅ Sitemap XML automático
✅ RSS Feed
✅ URLs amigáveis
✅ Open Graph e Twitter Cards
✅ Performance otimizada

## 🌐 Deploy

O site está configurado para deploy automático. Após fazer alterações:

1. Salve os arquivos
2. O sistema fará rebuild automático
3. Suas mudanças estarão online

## 📱 Contato

- **Email:** Configurado em `config.js`
- **Telefone:** Configurado em `config.js`
- **WhatsApp:** Link direto configurado
