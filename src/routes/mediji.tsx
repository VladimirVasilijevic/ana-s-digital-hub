import { ContentError } from "@/components/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import { CardCollectionPage } from "@/components/CardCollectionPage";
import { MediaCard } from "@/components/MediaCard";
import { getHomeContent } from "@/lib/content.functions";
import { text, useGlobalContent } from "@/lib/site-data";

const title = "Gde ste me mogli videti?";
const description = "Gostovanja, razgovori i medijski nastupi Ane Vaspitač.";

export const Route = createFileRoute("/mediji")({
  errorComponent: ContentError,
  loader: () => getHomeContent(),
  head: () => ({
    meta: [
      { title: `${title} — Ana Vaspitač` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Ana Vaspitač` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ana-vaspitac.com/mediji" },
    ],
    links: [{ rel: "canonical", href: "https://www.ana-vaspitac.com/mediji" }],
  }),
  component: Collection,
});

function Collection() {
  const { media } = Route.useLoaderData();
  const { texts } = useGlobalContent();

  return (
    <CardCollectionPage title={text(texts, "media.title", title)} sectionId="mediji">
      {media.map((item) => (
        <MediaCard key={item.id} item={item} />
      ))}
    </CardCollectionPage>
  );
}
