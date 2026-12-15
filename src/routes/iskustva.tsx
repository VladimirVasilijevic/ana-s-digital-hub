import { ContentError } from "@/components/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import { CardCollectionPage } from "@/components/CardCollectionPage";
import { TestimonialCard } from "@/components/TestimonialCard";
import { getHomeContent } from "@/lib/content.functions";
import { text, useGlobalContent } from "@/lib/site-data";

const title = "Iskustva roditelja";
const description = "Iskustva roditelja koji koriste materijale Ane Vaspitač.";

export const Route = createFileRoute("/iskustva")({
  errorComponent: ContentError,
  loader: () => getHomeContent(),
  head: () => ({
    meta: [
      { title: `${title} — Ana Vaspitač` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Ana Vaspitač` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ana-vaspitac.com/iskustva" },
    ],
    links: [{ rel: "canonical", href: "https://www.ana-vaspitac.com/iskustva" }],
  }),
  component: Collection,
});

function Collection() {
  const { testimonials } = Route.useLoaderData();
  const { texts } = useGlobalContent();

  return (
    <CardCollectionPage title={text(texts, "testimonials.title", title)} sectionId="iskustva">
      {testimonials.map((item) => (
        <TestimonialCard key={item.id} quote={item.quote} author={item.author} />
      ))}
    </CardCollectionPage>
  );
}
