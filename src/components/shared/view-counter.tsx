"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { incrementViews, getViews } from "@/lib/actions/views";

interface ViewCounterProps {
  slug: string;
  trackView?: boolean;
}

export function ViewCounter({ slug, trackView = false }: ViewCounterProps) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    async function fetchViews() {
      if (trackView) {
        const count = await incrementViews(slug);
        setViews(count);
      } else {
        const count = await getViews(slug);
        setViews(count);
      }
    }

    fetchViews();
  }, [slug, trackView]);

  return (
    <span className="flex items-center gap-1 text-sm text-muted-foreground">
      <Eye className="h-4 w-4" />
      {views === null ? (
        <span className="inline-block h-4 w-8 animate-pulse rounded bg-muted" />
      ) : (
        <span>{views.toLocaleString("pt-BR")} views</span>
      )}
    </span>
  );
}
