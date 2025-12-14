"use client";

import { motion } from "framer-motion";
import { Briefcase, ArrowRight } from "lucide-react";

const experiences = [
  {
    period: "mar 2025 - nov 2025",
    title: "Estagiário de Desenvolvimento",
    company: "Alest Consultoria",
  },
  {
    period: "nov 2025 - Presente",
    title: "Desenvolvedor Fullstack Jr",
    company: "Alest Consultoria",
  },
];

export function CareerTimeline() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8"
      >
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            {/* Card */}
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card/50 px-5 py-4 backdrop-blur-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                <Briefcase className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{exp.period}</p>
                <h3 className="font-semibold">{exp.title}</h3>
                <p className="text-sm text-accent">{exp.company}</p>
              </div>
            </div>

            {/* Arrow between cards */}
            {index < experiences.length - 1 && (
              <ArrowRight className="hidden sm:block h-5 w-5 text-accent shrink-0" />
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
