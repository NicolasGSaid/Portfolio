import { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BlurText } from "@/components/ui/blur-text";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Confira meus projetos de desenvolvimento fullstack.",
};

const projects = [
  {
    slug: "modernizacao-legado",
    title: "Modernização de Legado",
    description:
      "Projeto de modernização de uma aplicação legado, resolvendo débitos técnicos de back e front end com arquitetura moderna.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["C#", ".NET", "Refatoração", "Clean Code"],
    github: "https://github.com/NicolasGSaid/ModernizacaoLegado",
    featured: true,
  },
  {
    slug: "todo-crud-fullstack",
    title: "TODO List Fullstack",
    description:
      "Aplicação completa de TODO List com API em Python/FastAPI e interface moderna em TypeScript/React.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    tags: ["Python", "FastAPI", "TypeScript", "React"],
    github: "https://github.com/NicolasGSaid/TodoCrudeAPI",
    featured: true,
  },
  {
    slug: "aulas-java-poo",
    title: "Exercícios Java POO",
    description:
      "Repositório dedicado ao registro dos exercícios de Java POO da universidade, demonstrando conceitos de orientação a objetos.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    tags: ["Java", "POO", "UNIP"],
    github: "https://github.com/NicolasGSaid/AulasJavaPOO",
    featured: false,
  },
  {
    slug: "aulas-c",
    title: "Programação em C",
    description:
      "Exercícios e projetos desenvolvidos em linguagem C, focados em estruturas de dados e algoritmos.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    tags: ["C", "Algoritmos", "Estrutura de Dados"],
    github: "https://github.com/NicolasGSaid/AulasC",
    featured: false,
  },
];

export default function ProjectsPage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <div className="mx-auto max-w-6xl px-4 py-32 sm:px-6">
      {/* Header */}
      <div className="mb-16">
        <BlurText 
          text="Projetos" 
          className="text-4xl font-bold tracking-tight sm:text-5xl"
          animateBy="letters"
        />
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Uma seleção dos meus trabalhos mais recentes. Cada projeto representa
          um desafio único resolvido com código limpo e design moderno.
        </p>
      </div>

      {/* Featured Projects */}
      <section className="mb-24">
        <h2 className="mb-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Em Destaque
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <a
              key={project.slug}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-accent">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.slice(0, 4).map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Other Projects */}
      <section>
        <h2 className="mb-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Outros Projetos
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project) => (
            <SpotlightCard
              key={project.slug}
              className="group bg-card/50 p-6 transition-all duration-300 hover:border-accent/50 hover:bg-card"
            >
              <h3 className="font-semibold group-hover:text-accent">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
}
