"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles, MapPin, Briefcase, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextType } from "@/components/ui/text-type";
import { Magnet } from "@/components/ui/magnet";
import { ShinyText } from "@/components/ui/shiny-text";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-4 pt-16">
      {/* Background Gradient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute -bottom-1/2 right-0 h-[600px] w-[600px] rounded-full bg-accent-secondary/10 blur-[100px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left - Photo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto w-full max-w-md lg:mx-0"
        >
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/nicolas.jpeg"
              alt="Nicolas Dias"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-accent/20 blur-2xl" />
          <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-accent-secondary/20 blur-2xl" />
        </motion.div>

        {/* Right - Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col justify-center text-center lg:text-left"
        >
          {/* Badge */}
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent mx-auto lg:mx-0">
            <Sparkles className="h-4 w-4" />
            Software Developer @ Alest
          </span>

          {/* Title */}
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <TextType 
              text={["Nicolas Dias", "Fullstack Dev", "Cloud Enthusiast"]}
              typingSpeed={75}
              pauseDuration={2000}
              showCursor={true}
              cursorCharacter="|"
              className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent"
            />
          </h1>

          {/* Subtitle */}
          <p className="mt-2 text-xl text-accent">Desenvolvedor Fullstack</p>

          {/* Location & Info */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground lg:justify-start">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              São Paulo, Brasil
            </span>
            <span className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              21 anos
            </span>
          </div>

          {/* Description */}
          <p className="mt-6 text-muted-foreground">
            Construindo soluções escaláveis na nuvem com AI First mindset.
            Estudante de Ciência da Computação, focado em Cloud, APIs e arquiteturas modernas.
          </p>

          <p className="mt-4 text-sm text-muted-foreground italic">
            &quot;<ShinyText text="IA não vai substituir devs, mas devs que usam IA vão substituir os que não usam!" speed={6} />&quot;
          </p>

          {/* Tech Stack */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {["React", "Next.js", "Python", "FastAPI", "AWS", "Docker"].map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-muted/50 px-3 py-1 font-mono text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <Magnet magnetStrength={0.2}>
              <Button asChild size="lg">
                <Link href="/projects">Ver Projetos</Link>
              </Button>
            </Magnet>
            <Magnet magnetStrength={0.2}>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Contato</Link>
              </Button>
            </Magnet>
          </div>

          {/* Social Links */}
          <div className="mt-6 flex items-center justify-center gap-4 lg:justify-start">
            <a
              href="https://github.com/NicolasDiasAlest"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/nicolasdiasdev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="h-6 w-6 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
