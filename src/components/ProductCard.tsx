import { Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";
import type { Product } from "@/services/types";
import { formatPrice } from "@/lib/format";
import { mediaUrl } from "@/lib/media-url";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const image = mediaUrl(product.image_url);

  return (
    <article className="fade-up h-full min-w-0">
      <Link
        to="/prirucnik/$slug"
        params={{ slug: product.slug }}
        aria-label={`Saznaj više: ${product.title}`}
        className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-shadow duration-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:rounded-2xl"
      >
        {image ? (
          <img
            src={image}
            alt={`Naslovna ilustracija — ${product.title}`}
            loading="lazy"
            width={1024}
            height={768}
            className="aspect-[4/3] w-full object-cover"
          />
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-2 sm:gap-3 sm:p-4 lg:p-5">
          <h3 className="flex-1 text-sm leading-snug [overflow-wrap:anywhere] sm:text-lg lg:text-xl">
            {product.title}
          </h3>
          {product.price_amount ? (
            <p className="font-display text-xs font-bold text-primary [overflow-wrap:anywhere] sm:text-base lg:text-lg">
              {formatPrice({ amount: product.price_amount, currency: product.price_currency })}
            </p>
          ) : null}
          <div className="pt-1">
            <span
              className={cn(
                buttonVariants({ variant: "hero", size: "touch" }),
                "min-h-8 w-full min-w-0 whitespace-normal rounded-lg px-1 py-1 text-center text-[10px] leading-snug sm:min-h-12 sm:rounded-xl sm:px-3 sm:py-3 sm:text-sm lg:text-[15px]",
              )}
            >
              Saznaj više →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
