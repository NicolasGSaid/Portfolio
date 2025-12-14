import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { href: "https://github.com/NicolasDiasAlest", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/nicolasdiasdev", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:nicolas.dias@alest.com.br", icon: Mail, label: "Email" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projetos" },
  { href: "/blog", label: "Blog" },
  { href: "/guestbook", label: "Depoimentos" },
  { href: "/contact", label: "Contato" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight transition-colors hover:text-accent"
            >
              nicolas<span className="text-accent">.</span>dev
            </Link>
            <p className="text-sm text-muted-foreground">
              Software Developer @ Alest | AWS Enthusiast | 
              Construindo soluções escaláveis na nuvem.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Navegação
            </h3>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Conecte-se
            </h3>
            <div className="flex items-center gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Nicolas Dias. Todos os direitos
            reservados.
          </p>
          <p className="text-sm text-muted-foreground">
            Feito com{" "}
            <span className="text-accent">Next.js</span>,{" "}
            <span className="text-accent">Tailwind CSS</span> e{" "}
            <span className="text-accent-secondary">☕</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
