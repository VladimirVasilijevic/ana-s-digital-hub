import { buttonVariants } from "@/components/ui/button";
import type { FreeResource } from "@/services/types";
import { mediaUrl } from "@/lib/media-url";
import { cn } from "@/lib/utils";

export function ResourceCard({ resource }: { resource: FreeResource }) {
  const image = mediaUrl(resource.image_url);
  const isDownload = Boolean(resource.file_url);
  const href = mediaUrl(resource.file_url) ?? resource.external_url ?? "#";

  return (
    <article className="fade-up h-full min-w-0">
      <a
        href={href}
        aria-label={`${resource.cta_label || "Preuzmi besplatno"}: ${resource.title}`}
        {...(isDownload ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
        className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-shadow duration-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:rounded-2xl"
      >
        {image ? (
          <img
            src={image}
            alt={`Ilustracija — ${resource.title}`}
            loading="lazy"
            width={1024}
            height={768}
            className="aspect-[4/3] w-full object-cover"
          />
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-2 sm:gap-3 sm:p-4 lg:p-5">
          <div className="flex-1 [overflow-wrap:anywhere]">
            <h3 className="text-sm leading-snug sm:text-lg lg:text-xl">{resource.title}</h3>
            {resource.meta ? (
              <p className="mt-1 text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs">
                {resource.meta}
              </p>
            ) : null}
          </div>
          <span
            className={cn(
              buttonVariants({ variant: "soft", size: "touch" }),
              "min-h-8 w-full min-w-0 whitespace-normal rounded-lg px-1 py-1 text-center text-[10px] leading-snug [overflow-wrap:anywhere] sm:min-h-12 sm:rounded-xl sm:px-3 sm:py-3 sm:text-sm lg:text-[15px]",
            )}
          >
            {resource.cta_label || "Preuzmi besplatno →"}
          </span>
        </div>
      </a>
    </article>
  );
}
