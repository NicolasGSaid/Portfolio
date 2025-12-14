"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { motion } from "framer-motion";
import { Mail, Send, MapPin, Clock, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContactForm, type ContactFormState } from "@/lib/actions/contact";
import { BlurText } from "@/components/ui/blur-text";
import { Magnet } from "@/components/ui/magnet";
import { GradientText } from "@/components/ui/gradient-text";

const initialState: ContactFormState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Send className="mr-2 h-4 w-4" />
      )}
      {pending ? "Enviando..." : "Enviar mensagem"}
    </Button>
  );
}

function FormField({ 
  label, 
  name, 
  type = "text", 
  placeholder, 
  error 
}: { 
  label: string; 
  name: string; 
  type?: string; 
  placeholder: string; 
  error?: string[];
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <Input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        className={error ? "border-red-500" : ""}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          {error[0]}
        </p>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [state, formAction] = useActionState(submitContactForm, initialState);

  return (
    <div className="mx-auto max-w-6xl px-4 py-32 sm:px-6">
      <div className="grid gap-16 lg:grid-cols-2">
        {/* Left - Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <BlurText 
            text="Vamos conversar?" 
            className="text-4xl font-bold tracking-tight sm:text-5xl"
            animateBy="words"
          />
          <p className="mt-4 text-lg text-muted-foreground">
            Estou sempre aberto a discutir novos projetos, ideias criativas ou
            oportunidades de colaboração.
          </p>

          <div className="mt-12 space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Mail className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <a href="mailto:nicolas.dias@alest.com.br" className="text-lg font-medium hover:text-accent">
                  <GradientText>nicolas.dias@alest.com.br</GradientText>
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <MapPin className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Localização</p>
                <p className="text-lg font-medium">São Paulo, Brasil 🇧🇷</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-secondary/10">
                <Clock className="h-6 w-6 text-accent-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Disponibilidade</p>
                <p className="text-lg font-medium">Seg-Sex, 9h-18h (UTC-3)</p>
              </div>
            </div>
          </div>

          <div className="mt-12 rounded-xl border border-dashed border-border p-6">
            <p className="text-sm text-muted-foreground">
              Prefere uma conversa rápida? Me chame no{" "}
              <a href="https://linkedin.com/in/nicolasdiasdev" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                LinkedIn
              </a>{" "}ou{" "}
              <a href="https://github.com/NicolasDiasAlest" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                GitHub
              </a>.
            </p>
          </div>
        </motion.div>

        {/* Right - Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <form action={formAction} className="rounded-2xl border border-border bg-card p-8">
            <div className="space-y-6">
              {/* Status Message */}
              {state.message && (
                <div className={`rounded-lg p-4 ${state.success ? "bg-accent-secondary/10 text-accent-secondary" : "bg-red-500/10 text-red-500"}`}>
                  <p className="flex items-center gap-2 text-sm font-medium">
                    {state.success ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                    {state.message}
                  </p>
                </div>
              )}

              <FormField label="Nome" name="name" placeholder="Seu nome" error={state.errors?.name} />
              <FormField label="Email" name="email" type="email" placeholder="seu@email.com" error={state.errors?.email} />
              <FormField label="Assunto" name="subject" placeholder="Sobre o que você quer falar?" error={state.errors?.subject} />
              
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Mensagem
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Conte-me mais sobre seu projeto..."
                  rows={5}
                  className={state.errors?.message ? "border-red-500" : ""}
                />
                {state.errors?.message && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {state.errors.message[0]}
                  </p>
                )}
              </div>

              <Magnet>
                <SubmitButton />
              </Magnet>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
