'use client';

import { motion } from "framer-motion";
import { MessageSquare, Star, Quote } from "lucide-react";
import { BlurText } from "@/components/ui/blur-text";
import { ShinyText } from "@/components/ui/shiny-text";

const testimonials = [
  {
    id: 1,
    name: "Carlos Silva",
    role: "Tech Lead @ Nubank",
    message: "Nicolas é um desenvolvedor excepcional! Trabalhou comigo em um projeto complexo e entregou além das expectativas. Seu código é limpo e bem documentado.",
    rating: 5,
    avatar: "CS",
    date: "15 Nov, 2024"
  },
  {
    id: 2,
    name: "Ana Rodrigues",
    role: "Product Manager @ iFood",
    message: "Profissional dedicado e criativo. A interface que ele desenvolveu para nossa plataforma aumentou a conversão em 40%. Recomendo fortemente!",
    rating: 5,
    avatar: "AR",
    date: "28 Out, 2024"
  },
  {
    id: 3,
    name: "Pedro Santos",
    role: "CTO @ Startup XYZ",
    message: "Contratamos o Nicolas para construir nossa aplicação do zero. Ele entregou um produto robusto, escalável e com uma UX incrível. Voltarei a trabalhar com ele!",
    rating: 5,
    avatar: "PS",
    date: "10 Out, 2024"
  },
  {
    id: 4,
    name: "Mariana Costa",
    role: "Senior Developer @ Mercado Livre",
    message: "Excelente conhecimento em React e Next.js. Nicolas tem uma capacidade única de resolver problemas complexos de forma elegante.",
    rating: 5,
    avatar: "MC",
    date: "22 Set, 2024"
  },
  {
    id: 5,
    name: "Lucas Oliveira",
    role: "Founder @ DevStudio",
    message: "Um dos melhores desenvolvedores frontend que já conheci. Seu portfólio fala por si só. Design impecável e performance excepcional.",
    rating: 5,
    avatar: "LO",
    date: "05 Set, 2024"
  },
  {
    id: 6,
    name: "Juliana Ferreira",
    role: "UX Designer @ Globo",
    message: "Trabalhar com Nicolas foi uma experiência incrível. Ele transforma designs em realidade com perfeição pixel por pixel. Parceiro ideal para qualquer projeto!",
    rating: 5,
    avatar: "JF",
    date: "18 Ago, 2024"
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 50,
    scale: 0.9,
    rotateX: -15
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
      duration: 0.6
    }
  },
};

const starVariants = {
  hidden: { scale: 0, rotate: -180 },
  visible: (i: number) => ({
    scale: 1,
    rotate: 0,
    transition: {
      delay: i * 0.1,
      type: "spring" as const,
      stiffness: 200,
      damping: 10
    }
  }),
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={starVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Star
            className={`h-4 w-4 ${
              i < rating 
                ? "fill-yellow-400 text-yellow-400" 
                : "fill-muted text-muted"
            }`}
          />
        </motion.div>
      ))}
    </div>
  );
}

export default function GuestbookPage() {
  return (
    <div className="min-h-screen py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2">
            <MessageSquare className="h-4 w-4 text-accent" />
            <ShinyText
              text="Depoimentos"
              className="text-sm font-medium"
              speed={3}
            />
          </div>
          <BlurText
            text="O que dizem sobre mim"
            className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
            delay={100}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 text-lg text-muted-foreground"
          >
            Feedbacks de pessoas incríveis com quem tive o prazer de trabalhar
          </motion.p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.02, 
                y: -5,
                transition: { duration: 0.2 }
              }}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm transition-colors hover:border-accent/30 hover:bg-card/50"
            >
              {/* Quote icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 0.1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="absolute -right-4 -top-4"
              >
                <Quote className="h-24 w-24 text-accent" />
              </motion.div>

              {/* Content */}
              <div className="relative z-10">
                {/* Header with avatar and info */}
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-secondary text-sm font-bold text-white"
                    >
                      {testimonial.avatar}
                    </motion.div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {testimonial.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-4">
                  <StarRating rating={testimonial.rating} />
                </div>

                {/* Message */}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="text-sm leading-relaxed text-muted-foreground"
                >
                  "{testimonial.message}"
                </motion.p>

                {/* Date */}
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="mt-4 block text-xs text-muted-foreground/60"
                >
                  {testimonial.date}
                </motion.span>
              </div>

              {/* Hover gradient effect */}
              <motion.div
                className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/5 via-transparent to-accent-secondary/5 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground">
            Quer trabalhar comigo?{" "}
            <a 
              href="/contact" 
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              Entre em contato
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
