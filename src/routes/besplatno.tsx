import { ContentError } from "@/components/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import { CardCollectionPage } from "@/components/CardCollectionPage";
import { ResourceCard } from "@/components/ResourceCard";
import { getHomeContent } from "@/lib/content.functions";
import { text, useGlobalContent } from "@/lib/site-data";

const title = "Besplatno za vas 🎁";
const description = "Svi besplatni vodiči i materijali Ane Vaspitač za roditelje.";

export const Route = createFileRoute("/besplatno")({
  errorComponent: ContentError,
  loader: () => getHomeContent(),
  head: () => ({
    meta: [
      { title: `${title} — Ana Vaspitač` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Ana Vaspitač` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ana-vaspitac.com/besplatno" },
    ],
    links: [{ rel: "canonical", href: "https://www.ana-vaspitac.com/besplatno" }],
  }),
  component: Collection,
});

function Collection() {
  const { freeResources } = Route.useLoaderData();
  const { texts } = useGlobalContent();

  return (
    <CardCollectionPage title={text(texts, "free.title", title)} sectionId="besplatno">
      {freeResources.map((item) => (
        <ResourceCard key={item.id} resource={item} />
      ))}
    </CardCollectionPage>
  );
}
