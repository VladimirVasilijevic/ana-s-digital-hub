import { Fragment } from "react";

/** Renders `**bold**` segments as <strong>. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
          <strong key={i} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function TestimonialCard({ quote, author }: { quote: string; author: string }) {
  return (
    <figure className="flex h-full min-w-0 flex-col items-center rounded-xl border border-border bg-card p-2 text-center shadow-soft [overflow-wrap:anywhere] sm:rounded-2xl sm:p-4 lg:p-5">
      <span
        aria-hidden="true"
        className="font-serif text-2xl leading-none text-primary sm:text-4xl"
      >
        “
      </span>
      <blockquote className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground sm:text-sm lg:text-[15px]">
        <RichText text={quote} />
      </blockquote>
      {author ? (
        <figcaption className="mt-3 text-[10px] font-medium text-foreground sm:mt-5 sm:text-sm">
          – {author}
        </figcaption>
      ) : null}
    </figure>
  );
}
