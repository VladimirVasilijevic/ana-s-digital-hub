import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function ContentError({ reset }: ErrorComponentProps) {
  const router = useRouter();

  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-2xl flex-col items-center justify-center px-5 py-16 text-center">
      <h1 className="text-2xl">Sadržaj trenutno nije dostupan</h1>
      <p className="mt-3 text-[15px] text-muted-foreground">Pokušaj ponovo za koji trenutak.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button
          variant="hero"
          size="touch"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          Pokušaj ponovo
        </Button>
        <Button asChild variant="quiet" size="touch">
          <a href="/">Nazad na početnu</a>
        </Button>
      </div>
    </main>
  );
}
