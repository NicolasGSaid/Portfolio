# 🚀 Portfólio Fullstack 2025

Um portfólio pessoal moderno construído com Next.js 15, demonstrando competências fullstack com design "Future Dust" e funcionalidades dinâmicas.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwind-css)
![Prisma](https://img.shields.io/badge/Prisma-5.0-2D3748?logo=prisma)

## ✨ Features

- **Design System**: Tema "Future Dust" com dark mode, gradientes metálicos e tipografia bold
- **Bento Grid**: Layout modular responsivo inspirado em Apple e Linear
- **Animações**: Micro-interações suaves com Framer Motion
- **Guestbook**: Sistema de mensagens com SQLite + Prisma
- **Blog**: Posts com contador de visualizações
- **Formulário de Contato**: Validação com Zod e Server Actions
- **SEO Otimizado**: Open Graph images, sitemap dinâmico, JSON-LD

## 🛠️ Tech Stack

| Camada | Tecnologia |
|--------|------------|
| **Framework** | Next.js 15 (App Router) |
| **Linguagem** | TypeScript |
| **Estilização** | Tailwind CSS v4 |
| **Componentes** | shadcn/ui + Radix UI |
| **Animações** | Framer Motion |
| **Banco de Dados** | SQLite + Prisma |
| **Validação** | Zod |
| **Deploy** | Vercel |

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router (páginas)
│   ├── api/               # API Routes
│   ├── blog/              # Blog e posts
│   ├── projects/          # Projetos e estudos de caso
│   ├── guestbook/         # Livro de visitas
│   ├── contact/           # Formulário de contato
│   └── about/             # Sobre mim
├── components/
│   ├── ui/                # Componentes shadcn/ui
│   ├── layout/            # Header, Footer
│   ├── sections/          # Hero, Bento Grid, About Preview
│   └── shared/            # Componentes reutilizáveis
├── lib/
│   ├── actions/           # Server Actions
│   ├── prisma.ts          # Cliente Prisma
│   └── utils.ts           # Utilitários
└── hooks/                 # Custom hooks
```

## 🚀 Getting Started

### Pré-requisitos

- Node.js 18+
- npm ou pnpm

### Instalação

```bash
# Clone o repositório
git clone https://github.com/nicolas-dias/portfolio.git
cd portfolio

# Instale as dependências
npm install

# Configure o banco de dados
npx prisma generate
npx prisma db push

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Database
DATABASE_URL="file:/caminho/absoluto/para/prisma/dev.db"

# GitHub (opcional - para stats)
GITHUB_USERNAME="seu-username"
GITHUB_TOKEN="ghp_xxx"

# Spotify (opcional - para Now Playing)
SPOTIFY_CLIENT_ID=""
SPOTIFY_CLIENT_SECRET=""
SPOTIFY_REFRESH_TOKEN=""

# Site
NEXT_PUBLIC_BASE_URL="https://seu-dominio.com"
```

## 📜 Scripts Disponíveis

```bash
npm run dev        # Servidor de desenvolvimento
npm run build      # Build de produção
npm run start      # Inicia servidor de produção
npm run lint       # Verifica erros de lint
npx prisma studio  # Interface visual do banco
```

## 🎨 Design System

### Cores

```css
--background: #0a0a0a    /* Preto profundo */
--foreground: #fafafa    /* Branco suave */
--accent: #7c3aed        /* Roxo elétrico */
--accent-secondary: #22c55e /* Verde neon */
--muted: #27272a         /* Cinza escuro */
```

### Tipografia

- **Sans**: Geist Sans
- **Mono**: Geist Mono

## 📊 Métricas de Performance

| Métrica | Meta |
|---------|------|
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |

## 📝 License

MIT © Nicolas Dias

---

Feito com ❤️ usando Next.js, Tailwind CSS e ☕
