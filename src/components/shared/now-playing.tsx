"use client";

import { Music2 } from "lucide-react";

export function NowPlaying() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-500/10">
        <Music2 className="h-6 w-6 text-red-500" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-sm">
          YouTube Music
        </p>
        <p className="truncate text-xs text-muted-foreground">Ouvindo agora 🎵</p>
      </div>
    </div>
  );
}
