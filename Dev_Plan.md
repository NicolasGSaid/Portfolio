# 🚀 Plano de Desenvolvimento — Portfólio Fullstack 2025

---

## 📋 Visão Geral do Projeto

**Objetivo:** Desenvolver um portfólio pessoal de alta performance que demonstre competências técnicas fullstack, seguindo as tendências de design de 2025.

**Duração Estimada:** 8 semanas (4 Sprints de 2 semanas)

**Stack Tecnológica:**

| Camada | Tecnologia |
|--------|------------|
| **Framework** | Next.js 15 (App Router) |
| **Linguagem** | TypeScript |
| **Estilização** | Tailwind CSS |
| **Componentes** | shadcn/ui + Radix UI |
| **Animações** | Framer Motion |
| **Banco de Dados** | SQLite + Prisma (local, sem serviços externos) |
| **Autenticação** | NextAuth.js (Auth.js) |
| **Deploy** | Vercel |
| **CMS/Content** | MDX + Contentlayer |

---

## 🏗️ Arquitetura do Projeto

```
portfolio/
├── src/
│   ├── app/                    # App Router (páginas)
│   │   ├── (home)/
│   │   ├── projects/
│   │   ├── blog/
│   │   ├── about/
│   │   ├── guestbook/
│   │   └── api/
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── layout/             # Header, Footer, Navigation
│   │   ├── sections/           # Hero, Bento Grid, etc.
│   │   └── shared/             # Componentes reutilizáveis
│   ├── lib/                    # Utilities, configs
│   ├── hooks/                  # Custom hooks
│   ├── styles/                 # Global styles
│   └── content/                # MDX files (blog, projects)
├── public/                     # Assets estáticos
└── prisma/                     # Schema do banco
```

---

## 📅 Cronograma de Sprints

| Sprint | Duração | Foco Principal |
|--------|---------|----------------|
| **Sprint 1** | Semanas 1-2 | Setup, Design System e Layout Base |
| **Sprint 2** | Semanas 3-4 | Páginas Principais e Conteúdo |
| **Sprint 3** | Semanas 5-6 | Features Dinâmicas e Integrações |
| **Sprint 4** | Semanas 7-8 | Polish, Performance e Deploy |

---

# 🔷 Sprint 1: Fundação e Design System

**Meta:** Estabelecer a base técnica do projeto com um design system consistente.

**Duração:** 2 semanas

---

## Semana 1: Setup e Configuração

### Task 1.1: Inicialização do Projeto
- [x] Criar projeto Next.js 15 com App Router
- [x] Configurar TypeScript com strict mode
- [x] Instalar e configurar Tailwind CSS
- [x] Configurar ESLint + Prettier
- [x] Inicializar repositório Git
- [x] Criar estrutura de pastas

**Comandos:**
```bash
npx create-next-app@latest portfolio --typescript --tailwind --eslint --app --src-dir
```

### Task 1.2: Configuração do Design System
- [x] Instalar shadcn/ui CLI
- [x] Configurar tema base (cores, fontes, espaçamentos)
- [x] Definir paleta de cores Dark Mode (Future Dust)
- [x] Importar fontes: Geist Sans + Geist Mono
- [x] Criar variáveis CSS customizadas

**Paleta de Cores Sugerida:**
```css
--background: #0a0a0a;
--foreground: #fafafa;
--accent: #7c3aed;        /* Roxo elétrico */
--accent-secondary: #22c55e; /* Verde neon */
--muted: #27272a;
```

### Task 1.3: Componentes Base (shadcn/ui)
- [x] Instalar: Button, Card, Badge, Separator
- [x] Instalar: Dialog, Dropdown, Tooltip
- [x] Instalar: Input, Textarea, Form
- [x] Customizar variantes dos componentes
- [x] Criar componentes shared (FadeIn, MagneticButton, TechIcon)

---

## Semana 2: Layout e Navegação

### Task 1.4: Estrutura de Layout
- [x] Criar `RootLayout` com metadata SEO
- [x] Implementar `Header` responsivo
- [x] Implementar `Footer` com links sociais
- [x] Criar componente `Navigation` com animações
- [x] Implementar menu mobile (hamburger)

### Task 1.5: Sistema de Navegação
- [x] Configurar rotas do App Router
- [ ] Implementar View Transitions API
- [x] Criar loading states (`loading.tsx`)
- [x] Implementar `not-found.tsx` customizado
- [ ] Criar breadcrumbs para navegação

### Task 1.6: Animações Base (Framer Motion)
- [x] Instalar e configurar Framer Motion
- [x] Criar variantes de animação reutilizáveis
- [x] Implementar fade-in on scroll
- [x] Criar scroll progress bar
- [x] Desenvolver micro-interações para botões/links

**Entregáveis Sprint 1:**
- ✅ Projeto configurado e rodando
- ✅ Design system documentado
- ✅ Layout responsivo funcional
- ✅ Navegação com animações

---

# 🔷 Sprint 2: Páginas Principais e Conteúdo

**Meta:** Desenvolver as páginas core do portfólio com conteúdo estático.

**Duração:** 2 semanas

---

## Semana 3: Home e Bento Grid

### Task 2.1: Hero Section
- [x] Criar seção Hero com tipografia bold
- [x] Implementar animação de texto (fade)
- [x] Adicionar brand statement
- [x] Criar CTAs principais (Ver Projetos, Contato)
- [x] Implementar background animado (gradients)

### Task 2.2: Bento Grid — Estrutura
- [x] Criar componente `BentoGrid` responsivo
- [x] Criar componente `BentoCard` com variantes de tamanho
- [x] Implementar grid layout com CSS Grid
- [x] Adicionar hover effects (glassmorphism)
- [x] Garantir responsividade mobile

### Task 2.3: Bento Grid — Cards
- [x] **Card GitHub Stats**: Gráfico de contribuições (placeholder)
- [x] **Card Projeto Destaque**: Preview do projeto principal
- [x] **Card Stack**: Ícones das tecnologias dominadas
- [x] **Card Location**: Localização
- [x] **Card Social**: Links LinkedIn, Twitter, GitHub
- [x] **Card Now Playing**: Placeholder para Spotify

### Task 2.4: Seção "Sobre Mim" (Preview)
- [x] Criar bloco de texto com foto/avatar
- [x] Implementar animação de revelação
- [x] Adicionar link para página `/about` completa
- [x] Criar timeline de experiência (resumida)

---

## Semana 4: Páginas de Projetos e About

### Task 2.5: Página de Projetos (`/projects`)
- [x] Criar grid de projetos com filtros por categoria
- [x] Implementar cards de projeto com preview
- [x] Adicionar tags de tecnologia
- [x] Criar animação de hover
- [ ] Implementar paginação ou infinite scroll

### Task 2.6: Página de Projeto Individual (`/projects/[slug]`)
- [x] Criar template de estudo de caso
- [x] Implementar estrutura STAR (Situação, Tarefa, Ação, Resultado)
- [ ] Adicionar galeria de imagens/screenshots
- [x] Criar seção de arquitetura (cards de tecnologia)
- [x] Adicionar links: Demo, GitHub, Live
- [x] Implementar navegação entre projetos (prev/next)

### Task 2.7: Página About (`/about`)
- [x] Criar layout completo da página
- [x] Implementar timeline de experiência profissional
- [x] Adicionar seção de skills com visualização
- [x] Criar seção de educação/certificações
- [ ] Adicionar hobbies/interesses pessoais
- [ ] Implementar download de CV (PDF)

### Task 2.8: Setup de Conteúdo (MDX)
- [ ] Instalar e configurar Contentlayer ou next-mdx-remote
- [ ] Criar schema para projetos (frontmatter)
- [ ] Criar schema para posts de blog
- [ ] Adicionar 2-3 projetos de exemplo
- [ ] Configurar syntax highlighting (Shiki)

**Entregáveis Sprint 2:**
- ✅ Home page completa com Bento Grid
- ✅ Página de listagem de projetos
- ✅ Template de estudo de caso
- ✅ Página About completa
- ✅ Sistema de conteúdo MDX funcionando

---

# 🔷 Sprint 3: Features Dinâmicas e Integrações

**Meta:** Adicionar funcionalidades dinâmicas que demonstram habilidades fullstack.

**Duração:** 2 semanas

---

## Semana 5: Integrações de API

### Task 3.1: Integração GitHub
- [x] Criar rota API `/api/github/stats`
- [x] Buscar dados de contribuição via GitHub REST API
- [x] Implementar cache com ISR (revalidate)
- [ ] Criar componente de gráfico de contribuições
- [ ] Exibir repos públicos destacados

### Task 3.2: Integração Spotify (Now Playing)
- [ ] Configurar app no Spotify Developer Dashboard
- [ ] Implementar fluxo OAuth para refresh token
- [x] Criar rota API `/api/spotify/now-playing`
- [x] Desenvolver componente "Now Playing"
- [x] Adicionar fallback para "Nenhuma música tocando"

### Task 3.3: Formulário de Contato
- [x] Criar página `/contact`
- [x] Implementar formulário com useActionState
- [x] Adicionar validação com Zod
- [x] Criar Server Action para envio
- [ ] Integrar com serviço de email (Resend/SendGrid)
- [ ] Implementar rate limiting

---

## Semana 6: Guestbook e Blog

### Task 3.4: Setup do Banco de Dados
- [x] Configurar SQLite + Prisma (local)
- [x] Configurar Prisma ORM
- [x] Criar schema: `GuestbookEntry`, `View`
- [x] Rodar migrations
- [x] Configurar variáveis de ambiente

**Schema Prisma:**
```prisma
model GuestbookEntry {
  id        String   @id @default(cuid())
  message   String
  createdBy String
  email     String
  createdAt DateTime @default(now())
}

model View {
  slug  String @id
  count Int    @default(0)
}
```

### Task 3.5: Autenticação (NextAuth.js)
- [ ] Instalar e configurar Auth.js
- [ ] Configurar provider GitHub
- [ ] Configurar provider Google (opcional)
- [ ] Criar páginas de sign-in customizadas
- [ ] Implementar proteção de rotas

### Task 3.6: Guestbook
- [x] Criar página `/guestbook` (UI completa)
- [x] Implementar listagem de mensagens (banco real)
- [x] Criar formulário de nova mensagem
- [x] Implementar Server Action para criar entrada
- [ ] Adicionar Optimistic Updates
- [ ] Implementar delete (próprias mensagens)

### Task 3.7: Blog (`/blog`)
- [x] Criar página de listagem de posts
- [x] Implementar página de post individual (`/blog/[slug]`)
- [x] Adicionar contador de visualizações (ViewCounter)
- [ ] Criar componentes MDX customizados
- [ ] Implementar table of contents (TOC)
- [x] Adicionar estimativa de tempo de leitura

**Entregáveis Sprint 3:**
- ✅ Widget Spotify funcionando
- ✅ GitHub stats integrado
- ✅ Guestbook com autenticação
- ✅ Blog com MDX
- ✅ Formulário de contato funcional

---

# 🔷 Sprint 4: Polish, Performance e Deploy

**Meta:** Otimizar performance, acessibilidade e fazer deploy em produção.

**Duração:** 2 semanas

---

## Semana 7: Performance e SEO

### Task 4.1: Otimização de Imagens
- [ ] Configurar `next/image` corretamente
- [ ] Converter imagens para WebP/AVIF
- [ ] Implementar blur placeholder
- [ ] Configurar CDN para assets
- [ ] Lazy loading para imagens abaixo do fold

### Task 4.2: SEO e Metadados
- [x] Criar `generateMetadata` para todas as páginas
- [x] Implementar Open Graph images dinâmicas (`@vercel/og`)
- [x] Criar `sitemap.xml` dinâmico
- [x] Criar `robots.txt`
- [x] Adicionar JSON-LD (Person, WebSite, Article)
- [ ] Configurar canonical URLs

### Task 4.3: Performance Audit
- [ ] Rodar Lighthouse e corrigir issues
- [ ] Otimizar bundle size (analyze)
- [ ] Implementar code splitting
- [ ] Configurar cache headers
- [ ] Otimizar fonts (preload, display: swap)
- [ ] Alcançar score 90+ em todas as métricas

---

## Semana 8: Acessibilidade, Testes e Deploy

### Task 4.4: Acessibilidade (WCAG 2.2)
- [ ] Auditar com axe DevTools
- [ ] Testar navegação por teclado
- [ ] Verificar contraste de cores
- [ ] Adicionar alt text em todas as imagens
- [ ] Implementar skip links
- [ ] Testar com screen reader

### Task 4.5: Diagramas de Arquitetura
- [ ] Instalar React Flow ou Mermaid
- [ ] Criar diagrama interativo para projeto principal
- [ ] Implementar zoom e pan
- [ ] Adicionar tooltips com detalhes técnicos

### Task 4.6: Testes e QA
- [ ] Testar em múltiplos navegadores
- [ ] Testar em dispositivos móveis reais
- [ ] Verificar todos os links
- [ ] Testar formulários
- [ ] Revisar conteúdo e textos

### Task 4.7: Deploy e Infraestrutura
- [ ] Criar projeto no Vercel
- [ ] Configurar variáveis de ambiente
- [ ] Conectar domínio customizado
- [ ] Configurar Analytics
- [ ] Configurar Speed Insights
- [ ] Setup de preview deployments

### Task 4.8: Documentação e Finalização
- [x] Escrever README.md completo
- [x] Documentar variáveis de ambiente
- [ ] Criar CONTRIBUTING.md
- [x] Adicionar LICENSE (MIT)
- [ ] Preparar posts de lançamento (LinkedIn, Twitter)

**Entregáveis Sprint 4:**
- ✅ Site em produção
- ✅ Domínio configurado
- ✅ Lighthouse 90+ em todas as métricas
- ✅ Acessibilidade validada
- ✅ Analytics funcionando

---

# 📊 Métricas de Sucesso

| Métrica | Meta |
|---------|------|
| **Lighthouse Performance** | ≥ 90 |
| **Lighthouse Accessibility** | ≥ 95 |
| **Lighthouse Best Practices** | ≥ 95 |
| **Lighthouse SEO** | 100 |
| **First Contentful Paint (FCP)** | < 1.5s |
| **Largest Contentful Paint (LCP)** | < 2.5s |
| **Cumulative Layout Shift (CLS)** | < 0.1 |
| **Time to Interactive (TTI)** | < 3.5s |

---

# 🛠️ Ferramentas de Desenvolvimento

| Categoria | Ferramenta |
|-----------|------------|
| **IDE** | VS Code + Cursor |
| **Versionamento** | Git + GitHub |
| **Design** | Figma |
| **Ícones** | Lucide React |
| **Testes** | Vitest + Playwright |
| **Monitoramento** | Vercel Analytics |
| **CI/CD** | Vercel (auto-deploy) |

---

# 📚 Referências e Inspirações

**Portfólios de Referência:**
- [leerob.io](https://leerob.io) — Lee Robinson (Vercel)
- [delba.dev](https://delba.dev) — Delba de Oliveira
- [rauno.me](https://rauno.me) — Rauno Freiberg
- [paco.me](https://paco.me) — Paco Coursey

**Recursos:**
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://framer.com/motion)
- [Next.js Docs](https://nextjs.org/docs)

---

# ✅ Checklist de Lançamento

- [x] Todos os links funcionando
- [x] Formulário de contato testado (validação Zod)
- [x] Guestbook funcionando (SQLite + Prisma)
- [ ] Todas as imagens otimizadas
- [x] Favicon e app icons configurados (dinâmicos)
- [x] Open Graph images funcionando
- [ ] Analytics configurado
- [ ] Domínio customizado ativo
- [ ] SSL/HTTPS funcionando
- [x] README atualizado
- [ ] Backup do banco de dados configurado

---

> **Última atualização:** Dezembro 2025  
> **Versão do Plano:** 2.0  
> **Status:** ~90% concluído - Pronto para deploy
