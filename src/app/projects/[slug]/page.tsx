import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  Calendar,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock data - será substituído por MDX/CMS
const projects = [
  {
    slug: "ecommerce-platform",
    title: "E-commerce Platform",
    description:
      "Plataforma completa de e-commerce com dashboard admin, pagamentos integrados com Stripe e sincronização com múltiplos marketplaces.",
    longDescription: `
      Uma solução enterprise de e-commerce desenvolvida do zero, focando em escalabilidade, 
      performance e experiência do usuário. O projeto incluiu desde a arquitetura do sistema 
      até a implementação de features avançadas de checkout e gestão de inventário.
    `,
    tags: ["Next.js", "Prisma", "Stripe", "PostgreSQL", "Tailwind CSS", "Redis"],
    github: "https://github.com",
    demo: "https://demo.com",
    date: "2024-12-01",
    duration: "4 meses",
    role: "Tech Lead",
    // Estrutura STAR
    situation:
      "A empresa cliente operava com uma plataforma legada de e-commerce que apresentava latência de 3+ segundos no checkout, causando 15% de abandono de carrinho e limitando o crescimento do negócio.",
    task: "Como Tech Lead, meu objetivo era redesenhar completamente a arquitetura do sistema, reduzir a latência para menos de 500ms e implementar integrações com marketplaces externos (Mercado Livre, Amazon).",
    action: `
      - Migrei a arquitetura monolítica para microsserviços usando Node.js e Redis para cache
      - Implementei SSR com Next.js para melhorar SEO e First Contentful Paint
      - Integrei Stripe para pagamentos com suporte a PIX e cartões
      - Desenvolvi sistema de sincronização em tempo real com marketplaces via webhooks
      - Configurei CI/CD com GitHub Actions e deploy automatizado na Vercel
    `,
    result:
      "Redução de latência de 3s para 180ms (94% de melhoria). Abandono de carrinho caiu de 15% para 4%. Aumento de 32% na conversão de vendas nos primeiros 3 meses após o lançamento.",
    architecture: [
      { name: "Frontend", tech: "Next.js + React" },
      { name: "API Gateway", tech: "Node.js + Express" },
      { name: "Auth Service", tech: "NextAuth.js + JWT" },
      { name: "Payment Service", tech: "Stripe API" },
      { name: "Database", tech: "PostgreSQL + Prisma" },
      { name: "Cache", tech: "Redis Cluster" },
      { name: "Queue", tech: "BullMQ" },
    ],
  },
  {
    slug: "task-management",
    title: "Task Management App",
    description:
      "Aplicação de gerenciamento de tarefas com drag-and-drop, colaboração em tempo real e notificações push.",
    longDescription: `
      Sistema de gestão de projetos inspirado no Trello/Linear, com foco em colaboração 
      em tempo real e experiência fluida de drag-and-drop.
    `,
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "Tailwind CSS"],
    github: "https://github.com",
    demo: "https://demo.com",
    date: "2024-08-01",
    duration: "3 meses",
    role: "Fullstack Developer",
    situation:
      "A equipe de produto usava múltiplas ferramentas desconectadas para gestão de tarefas, causando perda de contexto e retrabalho.",
    task: "Desenvolver uma solução unificada com colaboração em tempo real e visualização Kanban.",
    action: `
      - Implementei WebSockets com Socket.io para sincronização em tempo real
      - Desenvolvi sistema de drag-and-drop com react-beautiful-dnd
      - Criei sistema de notificações push com service workers
      - Implementei autenticação OAuth com Google e GitHub
    `,
    result:
      "Adoção de 100% da equipe na primeira semana. Redução de 40% no tempo de reuniões de status.",
    architecture: [
      { name: "Frontend", tech: "React + Vite" },
      { name: "Realtime", tech: "Socket.io" },
      { name: "API", tech: "Node.js + Express" },
      { name: "Database", tech: "MongoDB" },
    ],
  },
];

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Projeto não encontrado" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = projects[currentIndex - 1];
  const nextProject = projects[currentIndex + 1];

  return (
    <div className="mx-auto max-w-4xl px-4 py-32 sm:px-6">
      {/* Back Link */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para projetos
      </Link>

      {/* Header */}
      <header className="mt-8">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 text-xl text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {new Date(project.date).toLocaleDateString("pt-BR", {
              month: "long",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            {project.duration}
          </span>
          <span className="text-accent">{project.role}</span>
        </div>

        <div className="mt-6 flex gap-4">
          <Button asChild>
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Ver Demo
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              Código Fonte
            </a>
          </Button>
        </div>
      </header>

      {/* Project Image */}
      <div className="mt-12 aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-accent/20 to-accent-secondary/20" />

      {/* Content - STAR Method */}
      <article className="mt-16 space-y-12">
        {/* Situation */}
        <section>
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
              S
            </span>
            Situação
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            {project.situation}
          </p>
        </section>

        {/* Task */}
        <section>
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
              T
            </span>
            Tarefa
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            {project.task}
          </p>
        </section>

        {/* Action */}
        <section>
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
              A
            </span>
            Ação
          </h2>
          <div className="mt-4 space-y-2 text-muted-foreground">
            {project.action
              .trim()
              .split("\n")
              .filter((line) => line.trim().startsWith("-"))
              .map((line, i) => (
                <p key={i} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{line.replace("-", "").trim()}</span>
                </p>
              ))}
          </div>
        </section>

        {/* Result */}
        <section>
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-secondary text-sm font-bold text-white">
              R
            </span>
            Resultado
          </h2>
          <p className="mt-4 text-lg font-medium text-foreground leading-relaxed">
            {project.result}
          </p>
        </section>

        {/* Architecture */}
        <section>
          <h2 className="text-2xl font-bold">Arquitetura do Sistema</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.architecture.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-border bg-card/50 p-4"
              >
                <p className="text-sm text-muted-foreground">{item.name}</p>
                <p className="mt-1 font-mono text-sm text-accent">{item.tech}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      {/* Navigation */}
      <nav className="mt-16 flex items-center justify-between border-t border-border pt-8">
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>{prevProject.title}</span>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </div>
  );
}
