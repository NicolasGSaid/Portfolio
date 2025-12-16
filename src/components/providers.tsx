"use client";

import { ScrollProgress } from "@/components/shared";
import { CursorEffect } from "@/components/ui/cursor-effect";
import Iridescence from "@/components/ui/iridescence";
import { ThemeProvider, useTheme } from "@/components/theme-provider";

function ThemedBackground() {
  const { theme } = useTheme();
  
  // No modo claro, usar cores mais claras para o Iridescence
  const bgColor: [number, number, number] = theme === "dark" 
    ? [0.1, 0.1, 0.15] 
    : [0.95, 0.95, 0.98];

  return (
    <>
      {/* Background animado */}
      <Iridescence
        color={bgColor}
        mouseReact={false}
        amplitude={0.1}
        speed={0.5}
      />
      {/* Overlay para legibilidade */}
      <div className="fixed inset-0 -z-[5] bg-background/85" />
    </>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ThemedBackground />
      <ScrollProgress />
      <CursorEffect />
      {children}
    </ThemeProvider>
  );
}
