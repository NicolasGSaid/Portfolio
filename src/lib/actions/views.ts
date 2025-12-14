"use server";

import { prisma } from "@/lib/prisma";

export async function incrementViews(slug: string) {
  try {
    const view = await prisma.view.upsert({
      where: { slug },
      update: {
        count: {
          increment: 1,
        },
      },
      create: {
        slug,
        count: 1,
      },
    });

    return view.count;
  } catch (error) {
    console.error("Erro ao incrementar views:", error);
    return 0;
  }
}

export async function getViews(slug: string) {
  try {
    const view = await prisma.view.findUnique({
      where: { slug },
    });

    return view?.count ?? 0;
  } catch (error) {
    console.error("Erro ao buscar views:", error);
    return 0;
  }
}

export async function getAllViews() {
  try {
    const views = await prisma.view.findMany();
    return views.reduce(
      (acc, view) => {
        acc[view.slug] = view.count;
        return acc;
      },
      {} as Record<string, number>
    );
  } catch (error) {
    console.error("Erro ao buscar todas as views:", error);
    return {};
  }
}
