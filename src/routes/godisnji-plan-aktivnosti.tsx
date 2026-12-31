import { ChevronDown } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ContactLinks } from "@/components/ContactLinks";
import { ContentError } from "@/components/ContentError";
import { PaymentBlock } from "@/components/PaymentBlock";
import { Button } from "@/components/ui/button";
import { annualPlan } from "@/data/annual-plan";
import { formatPrice } from "@/lib/format";

const url = "https://www.ana-vaspitac.com/godisnji-plan-aktivnosti";

export const Route = createFileRoute("/godisnji-plan-aktivnosti")({
  loader: async ({ parentMatchPromise }) => {
    const root = await parentMatchPromise;
    return annualPlan(root.loaderData?.texts ?? {});
  },
  head: ({ loaderData }) => {
    const plan = loaderData ?? annualPlan({});
    const title = `${plan.title} — ${plan.subtitle}`;
    const description = plan.intro.split(/(?<=\.)\s/)[0];
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        ...(plan.image ? [{ property: "og:image", content: new URL(plan.image, url).href }] : []),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: AnnualPlanPage,
  errorComponent: ContentError,
});

function AnnualPlanPage() {
  const plan = Route.useLoaderData();
  const [selected, setSelected] = useState(0);
  const order = useRef<HTMLElement>(null);
  const option = plan.options[selected]!;
  const sampleUrl = /^https?:\/\//i.test(plan.sampleUrl) ? plan.sampleUrl : undefined;

  function selectOption(index: number) {
    setSelected(index);
    order.current?.focus({ preventScroll: true });
    order.current?.scrollIntoView({ block: "start" });
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10">
      <Button asChild variant="link" className="mb-4 h-auto p-0 text-sm">
        <Link to="/">{plan.back}</Link>
      </Button>
      <h1 className="text-3xl leading-tight">{plan.title}</h1>
      <p className="mt-2 text-xl font-semibold text-primary">{plan.subtitle}</p>
      <img
        src={plan.image}
        alt={plan.alt}
        width={1344}
        height={756}
        className="mt-5 h-auto w-full rounded-2xl"
      />
      <p className="mt-5 whitespace-pre-line leading-relaxed text-muted-foreground">{plan.intro}</p>

      <section className="mt-8">
        <h2 className="text-xl">{plan.benefitsTitle}</h2>
        <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted-foreground">
          {plan.benefits
            .split("\n")
            .filter((item) => item.trim())
            .map((item, index) => (
              <li key={index} className="flex gap-2">
                <span aria-hidden="true" className="text-primary">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl">{plan.audienceTitle}</h2>
        <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
          {plan.audience}
        </p>
      </section>

      <section className="mt-8 rounded-2xl bg-muted p-5 sm:p-6">
        <h2 className="text-xl">{plan.sampleTitle}</h2>
        <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
          {plan.sample}
        </p>
        {sampleUrl && (
          <Button
            asChild
            variant="hero"
            size="touch"
            className="mt-4 w-full whitespace-normal sm:w-auto"
          >
            <a href={sampleUrl} target="_blank" rel="noopener noreferrer">
              {plan.sampleButton}
            </a>
          </Button>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-xl">{plan.monthsTitle}</h2>
        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
          {plan.months.map((month, index) => (
            <li key={index} className="whitespace-pre-line">
              <strong className="font-semibold text-foreground">{month.name}</strong> –{" "}
              {month.description}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">{plan.optionsTitle}</h2>
        <div className="mt-4 space-y-4">
          {plan.options.map((item, index) => (
            <article
              key={index}
              className="rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6"
            >
              <p className="text-sm text-muted-foreground">{item.duration}</p>
              <h3 className="mt-1 text-xl">{item.name}</h3>
              <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <p className="mt-4 font-display text-2xl font-extrabold text-primary">
                {formatPrice({ amount: item.price, currency: "€" })} {item.period}
              </p>
              {item.period && (
                <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">
                  {plan.discount}
                </p>
              )}
              <Button
                variant="hero"
                size="touch"
                className="mt-4 w-full whitespace-normal"
                aria-label={`${plan.order} ${item.name}`}
                onClick={() => selectOption(index)}
              >
                {plan.order}
              </Button>
            </article>
          ))}
        </div>
      </section>

      <section
        id="porudzbina"
        className="mt-10 scroll-mt-20 focus:outline-none"
        ref={order}
        tabIndex={-1}
        aria-labelledby="order-title"
      >
        <h2 id="order-title" className="text-xl">
          {plan.purchaseTitle}
        </h2>
        <div className="relative mt-4">
          <select
            aria-label={plan.optionsTitle}
            className="min-h-12 w-full appearance-none rounded-xl border bg-card pl-3 pr-12"
            value={selected}
            onChange={(event) => setSelected(Number(event.target.value))}
          >
            {plan.options.map((item, index) => (
              <option key={index} value={index}>
                {item.name}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2"
          />
        </div>
        <ol className="mt-4 space-y-5">
          <li>
            <h3 className="text-base font-semibold">{plan.step1}</h3>
            {option.period && (
              <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">
                {plan.discount}
              </p>
            )}
            <div className="mt-3">
              <PaymentBlock
                key={selected}
                price={{ amount: option.price, currency: "€" }}
                purpose={`${plan.title} — ${option.name}`}
              />
            </div>
          </li>
          <li>
            <h3 className="text-base font-semibold">{plan.step2}</h3>
            <p className="mt-1 whitespace-pre-line text-[15px] text-muted-foreground">
              {plan.receipt}
            </p>
          </li>
          <li>
            <h3 className="text-base font-semibold">{plan.step3}</h3>
            <div className="mt-3">
              <ContactLinks only={["whatsapp", "viber", "email", "instagram"]} />
            </div>
          </li>
          <li>
            <h3 className="text-base font-semibold">{plan.step4}</h3>
            <p className="mt-1 whitespace-pre-line text-[15px] text-muted-foreground">
              {plan.delivery}
            </p>
          </li>
        </ol>
      </section>
    </main>
  );
}
