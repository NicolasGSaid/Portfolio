import { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BlurText } from "@/components/ui/blur-text";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artigos sobre desenvolvimento, tecnologia e carreira.",
};

const posts = [
  {
    slug: "como-construi-meu-portfolio-2025",
    title: "Como Construí Meu Portfólio em 2025",
    description:
      "Um deep dive nas decisões técnicas, design system e stack tecnológica usada para criar este portfólio.",
    date: "2025-01-15",
    readTime: "8 min",
    tags: ["Next.js", "React", "Design"],
    featured: true,
  },
  {
    slug: "react-server-components-guia-completo",
    title: "React Server Components: Guia Completo",
    description:
      "Entenda como RSC funciona, quando usar e as melhores práticas para aplicações Next.js.",
    date: "2025-01-10",
    readTime: "12 min",
    tags: ["React", "Next.js", "Performance"],
    featured: true,
  },
  {
    slug: "arquitetura-microsservicos-nodejs",
    title: "Arquitetura de Microsserviços com Node.js",
    description:
      "Padrões, ferramentas e lições aprendidas construindo sistemas distribuídos em produção.",
    date: "2025-01-05",
    readTime: "15 min",
    tags: ["Node.js", "Arquitetura", "Backend"],
    featured: false,
  },
  {
    slug: "typescript-tips-avancados",
    title: "10 Tips Avançados de TypeScript",
    description:
      "Técnicas e padrões que vão elevar seu código TypeScript ao próximo nível.",
    date: "2024-12-20",
    readTime: "10 min",
    tags: ["TypeScript", "JavaScript"],
    featured: false,
  },
];

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  const featuredPosts = posts.filter((p) => p.featured);
  const recentPosts = posts.filter((p) => !p.featured);

  return (
    <div className="mx-auto max-w-6xl px-4 py-32 sm:px-6">
      {/* Header */}
      <div className="mb-16">
        <BlurText text="Blog" className="text-4xl font-bold tracking-tight sm:text-5xl" animateBy="letters" />
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Pensamentos sobre desenvolvimento, arquitetura de software e as
          tecnologias que uso no dia a dia.
        </p>
      </div>

      {/* Featured Posts */}
      <section className="mb-24">
        <h2 className="mb-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Artigos em Destaque
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {featuredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h3 className="mt-4 text-2xl font-semibold group-hover:text-accent">
                {post.title}
              </h3>

              <p className="mt-2 text-muted-foreground">{post.description}</p>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </span>
                </div>

                <span className="flex items-center gap-1 text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
                  Ler mais
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Posts */}
      <section>
        <h2 className="mb-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Artigos Recentes
        </h2>
        <div className="space-y-6">
          {recentPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex items-center justify-between rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-accent/50 hover:bg-card"
            >
              <div>
                <div className="flex flex-wrap gap-2">
                  {post.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <h3 className="mt-2 font-semibold group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                  {post.description}
                </p>
              </div>

              <div className="ml-4 hidden flex-col items-end gap-2 text-sm text-muted-foreground sm:flex">
                <span>{formatDate(post.date)}</span>
                <span>{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
