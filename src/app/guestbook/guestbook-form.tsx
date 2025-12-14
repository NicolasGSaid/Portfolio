"use client";

import { useRef, useState, useTransition } from "react";
import { Send, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createGuestbookEntry } from "@/lib/actions/guestbook";

export function GuestbookForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await createGuestbookEntry(formData);

      if (result.error) {
        setStatus("error");
        setErrorMessage(result.error);
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("success");
        formRef.current?.reset();
        setTimeout(() => setStatus("idle"), 3000);
      }
    });
  }

  return (
    <form ref={formRef} action={handleSubmit} className="space-y-4">
      {/* Name Input */}
      <div>
        <input
          type="text"
          name="createdBy"
          required
          placeholder="Seu nome"
          className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          maxLength={50}
        />
      </div>

      {/* Message Input */}
      <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-2">
        <input
          type="text"
          name="message"
          required
          placeholder="Sua mensagem..."
          className="flex-1 bg-transparent px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none"
          maxLength={200}
        />
        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : status === "success" ? (
            <CheckCircle className="h-4 w-4" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Status Messages */}
      {status === "success" && (
        <p className="text-sm text-accent-secondary">
          ✓ Mensagem enviada com sucesso!
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-500">{errorMessage}</p>
      )}

      {/* Character count hint */}
      <p className="text-xs text-muted-foreground">
        Máximo de 200 caracteres. Seja gentil! 😊
      </p>
    </form>
  );
}
