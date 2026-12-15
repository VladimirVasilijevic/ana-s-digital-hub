import type { MediaAppearance } from "@/services/types";
import { mediaUrl } from "@/lib/media-url";

/** Derives a YouTube thumbnail when no explicit image is stored. */
function youtubeThumb(url: string): string | undefined {
  const match = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return match ? `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg` : undefined;
}

export function MediaCard({ item }: { item: MediaAppearance }) {
  const image = mediaUrl(item.image_url) ?? youtubeThumb(item.url);

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Pogledaj: ${item.title}`}
      className="fade-up group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-shadow duration-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:rounded-2xl"
    >
      <div className="relative">
        {image ? (
          <img
            src={image}
            alt={`Naslovna slika — ${item.title}`}
            loading="lazy"
            width={480}
            height={360}
            className="aspect-video w-full object-cover"
          />
        ) : (
          <div className="aspect-video w-full bg-secondary" />
        )}
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-7 w-10 items-center justify-center rounded-lg bg-card/90 shadow-soft transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-16 sm:rounded-xl">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-primary sm:h-5 sm:w-5"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-2 [overflow-wrap:anywhere] sm:gap-3 sm:p-4 lg:p-5">
        <p className="text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs">
          Video{item.source ? ` · ${item.source}` : ""}
        </p>
        <h3 className="text-sm leading-snug group-hover:text-primary sm:text-lg lg:text-xl">
          {item.title}
        </h3>
      </div>
    </a>
  );
}
