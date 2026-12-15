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
    <figure className="flex h-full flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-soft">
      <span aria-hidden="true" className="font-serif text-4xl leading-none text-primary">
        “
      </span>
      <blockquote className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
        <RichText text={quote} />
      </blockquote>
      {author ? <figcaption className="mt-5 text-sm font-medium text-foreground">– {author}</figcaption> : null}
    </figure>
  );
}
