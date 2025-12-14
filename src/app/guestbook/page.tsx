import { Suspense } from "react";
import { MessageSquare, User } from "lucide-react";
import { getGuestbookEntries } from "@/lib/actions/guestbook";
import { GuestbookForm } from "./guestbook-form";
import { BlurText } from "@/components/ui/blur-text";
import { ShinyText } from "@/components/ui/shiny-text";

// Força renderização dinâmica (não pre-renderiza no build)
export const dynamic = "force-dynamic";

function formatDate(date: Date) {
  return date.toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

async function GuestbookMessages() {
  const entries = await getGuestbookEntries();

  if (entries.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border p-8 text-center">
        <p className="text-muted-foreground">
          Nenhuma mensagem ainda. Seja o primeiro a deixar uma!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {entries.map((entry) => (
        <div
          key={entry.id}
          className="rounded-xl border border-border bg-card/50 p-6 transition-colors hover:bg-card/80"
        >
          <p className="text-foreground">{entry.message}</p>
          <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10">
                <User className="h-3 w-3 text-accent" />
              </div>
              {entry.createdBy}
            </span>
            <span>{formatDate(entry.createdAt)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function MessagesLoading() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="animate-pulse rounded-xl border border-border bg-card/50 p-6"
        >
          <div className="h-4 w-3/4 rounded bg-muted" />
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-muted" />
              <div className="h-3 w-24 rounded bg-muted" />
            </div>
            <div className="h-3 w-20 rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function GuestbookPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-32 sm:px-6">
      {/* Header */}
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
          <MessageSquare className="h-8 w-8 text-accent" />
        </div>
        <BlurText 
          text="Guestbook" 
          className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl justify-center"
          animateBy="letters"
        />
        <p className="mt-4 text-lg text-muted-foreground">
          Deixe sua mensagem! Não precisa de login.
        </p>
      </div>

      {/* Form */}
      <div className="mt-12">
        <GuestbookForm />
      </div>

      {/* Messages */}
      <div className="mt-12">
        <Suspense fallback={<MessagesLoading />}>
          <GuestbookMessages />
        </Suspense>
      </div>

      {/* Info */}
      <div className="mt-12 rounded-xl border border-dashed border-border p-6 text-center">
        <p className="text-sm text-muted-foreground">
          Este guestbook é construído com{" "}
          <ShinyText text="Next.js Server Actions" className="text-accent" />,{" "}
          <ShinyText text="Prisma ORM" className="text-accent" speed={3} /> e{" "}
          <ShinyText text="SQLite" className="text-accent" speed={4} />.
        </p>
      </div>
    </div>
  );
}
