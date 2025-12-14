import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      {/* 404 */}
      <div className="relative">
        <h1 className="text-[150px] font-bold leading-none text-muted/20 sm:text-[200px]">
          404
        </h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-2xl font-semibold sm:text-3xl">
            Página não encontrada
          </p>
        </div>
      </div>

      <p className="mt-4 max-w-md text-muted-foreground">
        Desculpe, a página que você está procurando não existe ou foi movida.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button asChild>
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Voltar ao início
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Ver projetos
          </Link>
        </Button>
      </div>
    </div>
  );
}
