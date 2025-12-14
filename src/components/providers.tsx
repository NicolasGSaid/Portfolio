"use client";

import { ScrollProgress } from "@/components/shared";
import { CursorEffect } from "@/components/ui/cursor-effect";
import Iridescence from "@/components/ui/iridescence";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Background animado */}
      <Iridescence
        color={[0.1, 0.1, 0.15]}
        mouseReact={false}
        amplitude={0.1}
        speed={0.5}
      />
      {/* Overlay escuro para legibilidade */}
      <div className="fixed inset-0 -z-[5] bg-background/85" />
      <ScrollProgress />
      <CursorEffect />
      {children}
    </>
  );
}
