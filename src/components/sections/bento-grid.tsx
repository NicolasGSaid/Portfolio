"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  MapPin,
  Code2,
  Briefcase,
  Mail,
  Music,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUp } from "@/components/ui/count-up";
import { DecryptedText } from "@/components/ui/decrypted-text";

interface BentoCardProps {
  className?: string;
  children: React.ReactNode;
  href?: string;
}

function BentoCard({ className, children, href }: BentoCardProps) {
  const Component = href ? "a" : "div";
  const props = href
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Component
        {...props}
        className={cn(
          "group relative flex h-full flex-col rounded-2xl border border-border bg-card/50 p-5 backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:bg-card",
          href && "cursor-pointer",
          className
        )}
      >
        {children}
      </Component>
    </motion.div>
  );
}

const techStack = ["React", "Next.js", "TypeScript", "Python", "FastAPI", "AWS", "Docker", "PostgreSQL"];

export function BentoGrid() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10 text-center"
      >
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Um pouco sobre mim
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Tecnologia, projetos e conexões.
        </p>
      </motion.div>

      {/* Grid 2x3 - Layout limpo */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-3">
        {/* Projeto em Destaque */}
        <BentoCard href="https://github.com/NicolasDiasAlest/Automation-Boards-APP">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Projeto</span>
          </div>
          <h3 className="mt-3 font-semibold text-sm">Automation Boards</h3>
          <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
            Automação Monday.com
          </p>
        </BentoCard>

        {/* LinkedIn */}
        <BentoCard href="https://linkedin.com/in/nicolasdiasdev">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </div>
          <p className="mt-3 text-2xl font-bold">
            +<CountUp to={500} duration={2} className="tabular-nums" />
          </p>
          <p className="text-xs text-muted-foreground">Conexões</p>
        </BentoCard>

        {/* GitHub */}
        <BentoCard href="https://github.com/NicolasDiasAlest">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </div>
          <p className="mt-3 font-mono text-sm text-accent">
            <DecryptedText text="@NicolasDiasAlest" speed={40} />
          </p>
          <p className="text-xs text-muted-foreground">Projetos & código</p>
        </BentoCard>

        {/* Stack */}
        <BentoCard>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Code2 className="h-3.5 w-3.5" />
            <span>Stack</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {techStack.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="rounded bg-muted/50 px-2 py-0.5 text-[10px] font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </BentoCard>

        {/* Localização */}
        <BentoCard>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            <span>Local</span>
          </div>
          <p className="mt-3 font-semibold">São Paulo 🇧🇷</p>
          <p className="text-xs text-muted-foreground">21 anos</p>
        </BentoCard>

        {/* Foco */}
        <BentoCard>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Target className="h-3.5 w-3.5" />
            <span>Foco</span>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Estudando para</p>
          <p className="font-mono text-xs text-accent">AWS Developer Associate</p>
        </BentoCard>

        {/* YouTube Music */}
        <BentoCard href="https://music.youtube.com">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Music className="h-3.5 w-3.5 text-red-500" />
            <span>YouTube Music</span>
          </div>
          <p className="mt-3 font-semibold text-sm">Ouvindo agora</p>
          <p className="text-xs text-muted-foreground">🎵</p>
        </BentoCard>

        {/* Contato - 2 colunas */}
        <BentoCard className="col-span-2 bg-gradient-to-r from-accent/10 to-accent-secondary/10">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Mail className="h-3.5 w-3.5" />
                <span>Contato</span>
              </div>
              <p className="mt-2 font-semibold">Vamos conversar?</p>
              <p className="text-xs text-muted-foreground">Aberto para projetos e oportunidades</p>
            </div>
            <a
              href="mailto:nicolas.dias@alest.com.br"
              className="rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Enviar email
            </a>
          </div>
        </BentoCard>
      </div>
    </section>
  );
}
