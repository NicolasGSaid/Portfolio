import { MetadataRoute } from "next";

type ChangeFrequency = "weekly" | "monthly" | "always" | "hourly" | "daily" | "yearly" | "never";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://nicolas.dev";

  // Páginas estáticas
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as ChangeFrequency,
      priority: 1,
    },
    ...["/projects", "/blog", "/about", "/guestbook", "/contact"].map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as ChangeFrequency,
      priority: 0.8,
    })),
  ];

  // Projetos
  const projects: MetadataRoute.Sitemap = [
    "ecommerce-platform",
    "task-management",
    "analytics-dashboard",
    "ai-chat-assistant",
  ].map((slug) => ({
    url: `${baseUrl}/projects/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as ChangeFrequency,
    priority: 0.7,
  }));

  // Blog posts
  const posts: MetadataRoute.Sitemap = [
    "como-construi-meu-portfolio-2025",
    "react-server-components-guia-completo",
    "arquitetura-microsservicos-nodejs",
    "typescript-tips-avancados",
  ].map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as ChangeFrequency,
    priority: 0.6,
  }));

  return [...staticPages, ...projects, ...posts];
}
