import { ContentError } from "@/components/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import { CardCollectionPage } from "@/components/CardCollectionPage";
import { BundleCard } from "@/components/BundleCard";
import { getHomeContent } from "@/lib/content.functions";
import { text, useGlobalContent } from "@/lib/site-data";

const title = "Paketi";
const description = "Pregled svih paketa digitalnih materijala i podrške za roditelje.";

export const Route = createFileRoute("/paketi")({
  errorComponent: ContentError,
  loader: () => getHomeContent(),
  head: () => ({
    meta: [
      { title: `${title} — Ana Vaspitač` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Ana Vaspitač` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ana-vaspitac.com/paketi" },
    ],
    links: [{ rel: "canonical", href: "https://www.ana-vaspitac.com/paketi" }],
  }),
  component: Collection,
});

function Collection() {
  const { bundles } = Route.useLoaderData();
  const { texts } = useGlobalContent();

  return (
    <CardCollectionPage title={text(texts, "bundles.title", title)} sectionId="paketi">
      {bundles.map((item) => (
        <BundleCard key={item.id} bundle={item} />
      ))}
    </CardCollectionPage>
  );
}
