"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function getGuestbookEntries() {
  try {
    const entries = await prisma.guestbookEntry.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
    return entries;
  } catch (error) {
    // Retorna array vazio se banco não estiver disponível
    console.error("Erro ao buscar guestbook:", error);
    return [];
  }
}

export async function createGuestbookEntry(formData: FormData) {
  const message = formData.get("message") as string;
  const createdBy = formData.get("createdBy") as string;
  const email = formData.get("email") as string | null;

  if (!message || !createdBy) {
    return { error: "Mensagem e nome são obrigatórios" };
  }

  if (message.length > 200) {
    return { error: "Mensagem deve ter no máximo 200 caracteres" };
  }

  try {
    await prisma.guestbookEntry.create({
      data: {
        message: message.trim(),
        createdBy: createdBy.trim(),
        email: email?.trim() || null,
      },
    });

    revalidatePath("/guestbook");
    return { success: true };
  } catch (error) {
    console.error("Erro ao criar entrada:", error);
    return { error: "Erro ao salvar mensagem" };
  }
}

export async function deleteGuestbookEntry(id: string, userEmail: string) {
  try {
    const entry = await prisma.guestbookEntry.findUnique({
      where: { id },
    });

    if (!entry) {
      return { error: "Entrada não encontrada" };
    }

    // Verifica se o usuário é o autor
    if (entry.email !== userEmail) {
      return { error: "Você só pode deletar suas próprias mensagens" };
    }

    await prisma.guestbookEntry.delete({
      where: { id },
    });

    revalidatePath("/guestbook");
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar entrada:", error);
    return { error: "Erro ao deletar mensagem" };
  }
}
