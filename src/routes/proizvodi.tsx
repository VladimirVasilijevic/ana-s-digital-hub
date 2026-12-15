import { ContentError } from "@/components/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import { CardCollectionPage } from "@/components/CardCollectionPage";
import { ProductCard } from "@/components/ProductCard";
import { getHomeContent } from "@/lib/content.functions";
import { text, useGlobalContent } from "@/lib/site-data";

const title = "Kako mogu da ti pomognem?";
const description = "Svi priručnici i digitalni materijali Ane Vaspitač za roditelje.";

export const Route = createFileRoute("/proizvodi")({
  errorComponent: ContentError,
  loader: () => getHomeContent(),
  head: () => ({
    meta: [
      { title: `${title} — Ana Vaspitač` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Ana Vaspitač` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ana-vaspitac.com/proizvodi" },
    ],
    links: [{ rel: "canonical", href: "https://www.ana-vaspitac.com/proizvodi" }],
  }),
  component: Collection,
});

function Collection() {
  const { products } = Route.useLoaderData();
  const { texts } = useGlobalContent();

  return (
    <CardCollectionPage title={text(texts, "products.title", title)} sectionId="ponuda">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </CardCollectionPage>
  );
}
