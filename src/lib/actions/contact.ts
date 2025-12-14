"use server";

import { z } from "zod";
import { Resend } from "resend";
import { headers } from "next/headers";

const resend = new Resend("re_8U3ehvKH_EoidDgbxHWXmvpAioUsXkG1i");

// Rate limiting simples (em produção usar Redis/Upstash)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 3; // máximo de emails
const RATE_WINDOW = 60 * 60 * 1000; // 1 hora em ms

// Sanitização contra XSS
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (char) => map[char] || char);
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT) {
    return false;
  }

  record.count++;
  return true;
}

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .max(50, "Nome deve ter no máximo 50 caracteres"),
  email: z.string().email("Email inválido"),
  subject: z
    .string()
    .min(5, "Assunto deve ter pelo menos 5 caracteres")
    .max(100, "Assunto deve ter no máximo 100 caracteres"),
  message: z
    .string()
    .min(10, "Mensagem deve ter pelo menos 10 caracteres")
    .max(1000, "Mensagem deve ter no máximo 1000 caracteres"),
});

export type ContactFormState = {
  success: boolean;
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    subject?: string[];
    message?: string[];
  };
};

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  // Rate limiting - pega IP do cliente
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for")?.split(",")[0] || 
             headersList.get("x-real-ip") || 
             "unknown";

  if (!checkRateLimit(ip)) {
    return {
      success: false,
      message: "Muitas tentativas. Aguarde 1 hora antes de enviar novamente.",
    };
  }

  // Sanitização básica dos inputs
  const rawData = {
    name: formData.get("name")?.toString().trim(),
    email: formData.get("email")?.toString().trim().toLowerCase(),
    subject: formData.get("subject")?.toString().trim(),
    message: formData.get("message")?.toString().trim(),
  };

  // Validação
  const validatedFields = contactSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Por favor, corrija os erros abaixo.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, subject, message } = validatedFields.data;

  try {
    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: "nicolas.dias@alest.com.br",
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: `
        <h2>Nova mensagem do Portfolio</h2>
        <p><strong>Nome:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Assunto:</strong> ${escapeHtml(subject)}</p>
        <hr />
        <p><strong>Mensagem:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    return {
      success: true,
      message: "Mensagem enviada com sucesso! Entrarei em contato em breve.",
    };
  } catch (error) {
    console.error("Erro ao enviar mensagem:", error);
    return {
      success: false,
      message: "Erro ao enviar mensagem. Por favor, tente novamente.",
    };
  }
}
