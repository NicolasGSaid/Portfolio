"use client";

import { ScrollProgress } from "@/components/shared";
import { CursorEffect } from "@/components/ui/cursor-effect";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <CursorEffect />
      {children}
    </>
  );
}
