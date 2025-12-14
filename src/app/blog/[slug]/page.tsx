import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ViewCounter } from "@/components/shared";

// Mock data - será substituído por MDX
const posts = [
  {
    slug: "como-construi-meu-portfolio-2025",
    title: "Como Construí Meu Portfólio em 2025",
    description:
      "Um deep dive nas decisões técnicas, design system e stack tecnológica usada para criar este portfólio.",
    date: "2025-01-15",
    readTime: "8 min",
    tags: ["Next.js", "React", "Design"],
    author: "Nicolas Dias",
    content: `
## Introdução

Construir um portfólio em 2025 vai muito além de listar projetos. É uma demonstração técnica das suas habilidades, uma prova de conceito de que você domina as ferramentas que usa.

## Stack Tecnológica

Para este projeto, escolhi uma stack moderna e robusta:

- **Next.js 15** com App Router e React Server Components
- **TypeScript** para type safety
- **Tailwind CSS v4** para estilização
- **Framer Motion** para animações
- **shadcn/ui** para componentes acessíveis

## Design System

O design segue a tendência "Future Dust" de 2025, com:

- Modo escuro como padrão
- Tons metálicos e gradientes sutis
- Tipografia bold e expressiva
- Bento Grid para organização de conteúdo

## Bento Grid

A implementação do Bento Grid foi feita com CSS Grid puro, garantindo:

- Responsividade nativa
- Flexibilidade de tamanhos
- Animações suaves no hover

## Performance

O foco em performance resultou em:

- Score 95+ no Lighthouse
- LCP < 2s
- CLS < 0.1

## Conclusão

Este portfólio é um projeto vivo que continuarei evoluindo. O código está disponível no GitHub para quem quiser se inspirar.
    `,
  },
  {
    slug: "react-server-components-guia-completo",
    title: "React Server Components: Guia Completo",
    description:
      "Entenda como RSC funciona, quando usar e as melhores práticas para aplicações Next.js.",
    date: "2025-01-10",
    readTime: "12 min",
    tags: ["React", "Next.js", "Performance"],
    author: "Nicolas Dias",
    content: `
## O que são React Server Components?

React Server Components (RSC) são um novo paradigma de renderização que permite que componentes sejam executados exclusivamente no servidor.

## Benefícios

- **Zero JavaScript no cliente** para componentes server-only
- **Acesso direto ao banco de dados** sem API intermediária
- **Bundle size reduzido** significativamente
- **SEO melhorado** com HTML completo no primeiro load

## Quando usar Server Components

Use Server Components quando:

- O componente não precisa de interatividade
- Você precisa buscar dados do banco
- O componente é pesado em dependências

## Quando usar Client Components

Use "use client" quando:

- Precisa de useState, useEffect
- Usa event handlers (onClick, onChange)
- Usa APIs do browser (localStorage, geolocation)

## Conclusão

RSC representa uma mudança fundamental em como pensamos React. Dominar esse modelo é essencial para desenvolvimento moderno com Next.js.
    `,
  },
];

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Post não encontrado" };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Simple markdown to HTML (para demo - usar MDX em produção)
  const contentHtml = post.content
    .split("\n")
    .map((line) => {
      if (line.startsWith("## ")) {
        return `<h2 class="mt-10 mb-4 text-2xl font-bold">${line.replace("## ", "")}</h2>`;
      }
      if (line.startsWith("- **")) {
        const match = line.match(/- \*\*(.+?)\*\*(.+)/);
        if (match) {
          return `<li class="flex items-start gap-2 mb-2"><span class="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0"></span><span><strong class="text-foreground">${match[1]}</strong>${match[2]}</span></li>`;
        }
      }
      if (line.startsWith("- ")) {
        return `<li class="flex items-start gap-2 mb-2"><span class="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0"></span><span>${line.replace("- ", "")}</span></li>`;
      }
      if (line.trim() === "") return "";
      return `<p class="mb-4 text-muted-foreground leading-relaxed">${line}</p>`;
    })
    .join("");

  return (
    <div className="mx-auto max-w-3xl px-4 py-32 sm:px-6">
      {/* Back Link */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para blog
      </Link>

      {/* Header */}
      <header className="mt-8">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>

        <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <User className="h-4 w-4" />
            {post.author}
          </span>
          <span className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {new Date(post.date).toLocaleDateString("pt-BR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            {post.readTime} de leitura
          </span>
          <ViewCounter slug={post.slug} trackView />
        </div>
      </header>

      {/* Content */}
      <article
        className="prose-custom mt-12"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />

      {/* Share */}
      <div className="mt-16 rounded-xl border border-border bg-card/50 p-6 text-center">
        <p className="text-muted-foreground">
          Gostou do artigo? Compartilhe nas redes sociais!
        </p>
        <div className="mt-4 flex justify-center gap-4">
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://nicolas.dev/blog/${post.slug}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-muted px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Twitter
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://nicolas.dev/blog/${post.slug}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-muted px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
