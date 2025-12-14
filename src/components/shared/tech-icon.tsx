import { cn } from "@/lib/utils";

interface TechIconProps {
  name: string;
  className?: string;
}

// Mapeamento de cores por tecnologia
const techColors: Record<string, string> = {
  react: "#61DAFB",
  "next.js": "#ffffff",
  nextjs: "#ffffff",
  typescript: "#3178C6",
  javascript: "#F7DF1E",
  "node.js": "#339933",
  nodejs: "#339933",
  python: "#3776AB",
  go: "#00ADD8",
  rust: "#DEA584",
  postgresql: "#4169E1",
  mongodb: "#47A248",
  redis: "#DC382D",
  docker: "#2496ED",
  aws: "#FF9900",
  vercel: "#ffffff",
  tailwind: "#06B6D4",
  "tailwind css": "#06B6D4",
  prisma: "#2D3748",
  graphql: "#E10098",
  git: "#F05032",
  github: "#ffffff",
  figma: "#F24E1E",
  stripe: "#635BFF",
  supabase: "#3FCF8E",
};

export function TechIcon({ name, className }: TechIconProps) {
  const color = techColors[name.toLowerCase()] || "#a1a1aa";
  const initial = name.charAt(0).toUpperCase();

  return (
    <div
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-md border font-mono text-xs font-bold",
        className
      )}
      style={{
        borderColor: `${color}40`,
        backgroundColor: `${color}10`,
        color: color,
      }}
      title={name}
    >
      {initial}
    </div>
  );
}
