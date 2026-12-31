import { ContentError } from "@/components/ContentError";
import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/Section";
import { CardSlider } from "@/components/CardSlider";
import { ProductCard } from "@/components/ProductCard";
import { BundleCard } from "@/components/BundleCard";
import { ResourceCard } from "@/components/ResourceCard";
import { ContactLinks } from "@/components/ContactLinks";
import { MediaCard } from "@/components/MediaCard";
import { TestimonialCard } from "@/components/TestimonialCard";

import { annualPlan } from "@/data/annual-plan";
import { site } from "@/data/site";
import { getHomeContent } from "@/lib/content.functions";
import { text, useGlobalContent } from "@/lib/site-data";
import { mediaUrl } from "@/lib/media-url";

export const Route = createFileRoute("/")({
  errorComponent: ContentError,
  loader: () => getHomeContent(),
  head: () => ({
    meta: [
      { title: site.title },
      { name: "description", content: site.description },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Ana Vaspitač",
          url: "https://www.ana-vaspitac.com/",
          logo: "https://www.ana-vaspitac.com/icon-512.png",
          description: site.description,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Ana Vaspitač",
          jobTitle: "Vaspitačica",
          description: site.tagline,
          image: "https://www.ana-vaspitac.com/icon-512.png",
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { products, bundles, freeResources, media, consultation, testimonials } =
    Route.useLoaderData();
  const { texts, contact } = useGlobalContent();
  const plan = annualPlan(texts);

  return (
    <main>
      {/* HERO */}
      <section className="px-5 pb-12 pt-8 sm:pt-12">
        <div className="mx-auto grid w-full max-w-5xl items-center gap-8 md:grid-cols-2">
          <div className="fade-up flex flex-col items-center text-center md:items-start md:text-left">
            <img
              src={logo}
              alt="Ručni rad — vaspitačica Ana, logo"
              width={96}
              height={96}
              className="h-16 w-16"
            />
            <h1 className="mt-4 text-3xl leading-tight sm:text-4xl">
              {text(texts, "hero.title", "Dobro došli u Montessori svet")}
            </h1>
            <p className="mt-3 max-w-md text-[16px] leading-relaxed text-muted-foreground">
              {text(texts, "hero.tagline", site.tagline)}
            </p>

            <nav
              aria-label="Brza navigacija"
              className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap md:justify-start"
            >
              <Button
                asChild
                variant="hero"
                size="touchLg"
                className="w-full whitespace-normal sm:w-auto"
              >
                <a href="#godisnji-plan-aktivnosti">{plan.shortcut}</a>
              </Button>
              <Button asChild variant="hero" size="touchLg" className="w-full sm:w-auto">
                <a href="#paketi">{text(texts, "cta.bundles", "Paketi")}</a>
              </Button>
              <Button asChild variant="hero" size="touchLg" className="w-full sm:w-auto">
                <a href="#ponuda">{text(texts, "cta.products", "Proizvodi")}</a>
              </Button>
              <Button asChild variant="quiet" size="touchLg" className="w-full sm:w-auto">
                <a href="#konsultacije">{text(texts, "cta.consultations", "Konsultacije")}</a>
              </Button>
              <Button asChild variant="quiet" size="touchLg" className="w-full sm:w-auto">
                <a href="#saradnja">Saradnja sa vrtićima</a>
              </Button>
              <Button asChild variant="soft" size="touchLg" className="w-full sm:w-auto">
                <a href="#besplatno">{text(texts, "cta.free", "Besplatni sadržaj")}</a>
              </Button>
              <Button asChild variant="quiet" size="touchLg" className="w-full sm:w-auto">
                <a href="#iskustva">{text(texts, "cta.testimonials", "Iskustva roditelja")}</a>
              </Button>
              <Button asChild variant="quiet" size="touchLg" className="w-full sm:w-auto">
                <a href="#mediji">{text(texts, "cta.media", "Gde ste me mogli videti?")}</a>
              </Button>
            </nav>
          </div>

          <div className="fade-up order-first md:order-none">
            <img
              src={site.hero.image}
              alt={site.hero.imageAlt}
              width={1024}
              height={1024}
              fetchPriority="high"
              className="mx-auto w-full max-w-sm rounded-3xl bg-secondary object-cover md:max-w-full"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="o-meni" tone="muted">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_1.2fr]">
          <img
            src={mediaUrl(text(texts, "about.image")) ?? site.about.image}
            alt={site.about.imageAlt}
            loading="lazy"
            width={768}
            height={896}
            className="mx-auto w-40 rounded-2xl object-cover sm:w-52 md:w-full md:max-w-xs"
          />

          <div>
            <h2 className="text-2xl sm:text-3xl">{text(texts, "about.title", site.about.title)}</h2>
            <div className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted-foreground">
              {text(texts, "about.text", site.about.paragraphs.join("\n"))
                .split("\n")
                .filter(Boolean)
                .map((p) => (
                  <p key={p}>{p}</p>
                ))}
            </div>
            {contact?.instagram_url ? (
              <Button asChild variant="link" className="mt-3 h-auto p-0 text-[15px] font-semibold">
                <a href={contact.instagram_url} target="_blank" rel="noopener noreferrer">
                  {site.about.ctaLabel}
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      </Section>

      <Section id="godisnji-plan-aktivnosti" title={plan.title} subtitle={plan.subtitle}>
        <div className="grid items-center gap-5 rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6 md:grid-cols-[1fr_1.2fr] md:gap-8">
          <img
            src={plan.image}
            alt={plan.alt}
            loading="lazy"
            width={1344}
            height={756}
            className="h-auto w-full rounded-xl"
          />
          <div>
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-muted-foreground">
              {plan.intro}
            </p>
            <Button
              asChild
              variant="hero"
              size="touch"
              className="mt-4 w-full whitespace-normal sm:w-auto"
            >
              <Link to="/godisnji-plan-aktivnosti">{plan.more}</Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* BUNDLES */}
      {bundles.length > 0 ? (
        <Section
          id="paketi"
          action={
            <Button
              asChild
              variant="hero"
              size="touch"
              className="min-h-8 whitespace-normal rounded-lg px-5 py-1 text-center text-[10px] leading-snug sm:min-h-12 sm:rounded-xl sm:px-8 sm:py-3 sm:text-sm lg:text-[15px]"
            >
              <Link to="/paketi" aria-label="Vidi sve: Paketi">
                Vidi sve →
              </Link>
            </Button>
          }
          title={text(texts, "bundles.title", "Paketi")}
          subtitle={text(
            texts,
            "bundles.subtitle",
            "Više materijala na jednom mestu, po povoljnijoj ceni.",
          )}
        >
          <CardSlider label={text(texts, "bundles.title", "Paketi")}>
            {bundles.map((bundle) => (
              <BundleCard key={bundle.slug} bundle={bundle} />
            ))}
          </CardSlider>
        </Section>
      ) : null}

      {/* PRODUCTS & SERVICES */}
      <Section
        id="ponuda"
        action={
          <Button
            asChild
            variant="hero"
            size="touch"
            className="min-h-8 whitespace-normal rounded-lg px-5 py-1 text-center text-[10px] leading-snug sm:min-h-12 sm:rounded-xl sm:px-8 sm:py-3 sm:text-sm lg:text-[15px]"
          >
            <Link to="/proizvodi" aria-label="Vidi sve: Kako mogu da ti pomognem?">
              Vidi sve →
            </Link>
          </Button>
        }
        title={text(texts, "products.title", "Kako mogu da ti pomognem?")}
        subtitle={text(
          texts,
          "products.subtitle",
          "Praktični materijali i podrška za svakodnevne roditeljske situacije.",
        )}
      >
        <CardSlider label={text(texts, "products.title", "Kako mogu da ti pomognem?")}>
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </CardSlider>
      </Section>

      {/* CONSULTATIONS */}
      <Section
        id="konsultacije"
        tone="muted"
        title={text(texts, "consultations.title", "💬 Individualne konsultacije")}
        subtitle={
          consultation?.short_description ??
          "Razgovor jedan na jedan o konkretnoj situaciji sa tvojim detetom."
        }
      >
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            Zajedno pravimo plan koji možeš da primeniš odmah. Na stranici konsultacija su svi
            detalji: kako izgleda razgovor, cena, prijava preko forme i podaci za uplatu.
          </p>
          <Button asChild variant="hero" size="touch" className="mt-4 w-full sm:w-auto">
            <Link to="/konsultacije">Saznaj više →</Link>
          </Button>
        </div>
      </Section>

      {/* KINDERGARTEN PARTNERSHIP */}
      <Section
        id="saradnja"
        title="Saradnja sa vrtićima"
        subtitle="Praktična podrška roditeljima kroz vaš vrtić."
      >
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            Dajete roditeljima praktičnu podršku bez dodatnog opterećenja za vaš tim. Roditelji
            vašeg vrtića svakog meseca dobijaju jedan praktičan digitalni priručnik, a vrtić nema
            nikakve obaveze oko sadržaja. Detalji ponude i model saradnje su na posebnoj stranici.
          </p>
          <Button asChild variant="hero" size="touch" className="mt-4 w-full sm:w-auto">
            <Link to="/saradnja-vrtici">Saznaj više →</Link>
          </Button>
        </div>
      </Section>

      {/* FREE RESOURCES */}
      <Section
        id="besplatno"
        action={
          <Button
            asChild
            variant="hero"
            size="touch"
            className="min-h-8 whitespace-normal rounded-lg px-5 py-1 text-center text-[10px] leading-snug sm:min-h-12 sm:rounded-xl sm:px-8 sm:py-3 sm:text-sm lg:text-[15px]"
          >
            <Link to="/besplatno" aria-label="Vidi sve: Besplatno za vas 🎁">
              Vidi sve →
            </Link>
          </Button>
        }
        title={text(texts, "free.title", "Besplatno za vas 🎁")}
        subtitle={text(
          texts,
          "free.subtitle",
          "Materijali koje možeš odmah da preuzmeš i primeniš.",
        )}
      >
        <CardSlider label={text(texts, "free.title", "Besplatno za vas 🎁")}>
          {freeResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </CardSlider>
      </Section>

      {/* TESTIMONIALS (replaces the hidden webinar section) */}
      {testimonials.length > 0 ? (
        <Section
          id="iskustva"
          action={
            <Button
              asChild
              variant="hero"
              size="touch"
              className="min-h-8 whitespace-normal rounded-lg px-5 py-1 text-center text-[10px] leading-snug sm:min-h-12 sm:rounded-xl sm:px-8 sm:py-3 sm:text-sm lg:text-[15px]"
            >
              <Link to="/iskustva" aria-label="Vidi sve: Iskustva roditelja">
                Vidi sve →
              </Link>
            </Button>
          }
          tone="muted"
          title={text(texts, "testimonials.title", "Iskustva roditelja")}
          subtitle={text(
            texts,
            "testimonials.subtitle",
            "Šta kažu roditelji koji koriste materijale.",
          )}
        >
          <CardSlider label={text(texts, "testimonials.title", "Iskustva roditelja")}>
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} quote={t.quote} author={t.author} />
            ))}
          </CardSlider>
        </Section>
      ) : null}

      {/* MEDIA / TRUST */}
      <Section
        id="mediji"
        action={
          <Button
            asChild
            variant="hero"
            size="touch"
            className="min-h-8 whitespace-normal rounded-lg px-5 py-1 text-center text-[10px] leading-snug sm:min-h-12 sm:rounded-xl sm:px-8 sm:py-3 sm:text-sm lg:text-[15px]"
          >
            <Link to="/mediji" aria-label="Vidi sve: Gde ste me mogli videti?">
              Vidi sve →
            </Link>
          </Button>
        }
        title={text(texts, "media.title", "Gde ste me mogli videti?")}
        subtitle={text(texts, "media.subtitle", "Gostovanja i razgovori — klik otvara video.")}
      >
        {media.length > 0 ? (
          <CardSlider label={text(texts, "media.title", "Gde ste me mogli videti?")}>
            {media.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </CardSlider>
        ) : (
          <p className="rounded-xl border border-dashed border-border bg-card p-5 text-[15px] text-muted-foreground">
            Uskoro — gostovanja, podkasti i tekstovi biće dodati ovde.
          </p>
        )}
      </Section>

      {/* CONTACT & SOCIAL */}
      <Section
        id="kontakt"
        tone="muted"
        title={text(texts, "contact.title", "Pratimo se i tamo 👋")}
      >
        <ContactLinks />
      </Section>
    </main>
  );
}
