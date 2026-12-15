import { Children, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function CardCollectionPage({
  title,
  sectionId,
  children,
}: {
  title: string;
  sectionId: string;
  children: ReactNode;
}) {
  const cards = Children.toArray(children);

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-10">
      <Button asChild variant="link" className="mb-5 h-auto p-0 text-sm">
        <Link to="/" hash={sectionId}>
          ← Nazad na početnu
        </Link>
      </Button>
      <h1 className="mb-7 text-3xl leading-tight sm:text-4xl">{title}</h1>
      {cards.length > 0 ? (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {cards.map((card, index) => (
            <li
              key={typeof card === "object" && "key" in card ? card.key : index}
              className="h-full min-w-0"
            >
              {card}
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-border p-5 text-muted-foreground">
          Trenutno nema dostupnog sadržaja. Navrati ponovo uskoro.
        </p>
      )}
    </main>
  );
}
