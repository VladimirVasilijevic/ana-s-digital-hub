import { useState } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AdminPage, Card, Field, FileField, TextareaField } from "@/components/admin/AdminUI";
import { Button } from "@/components/ui/button";
import { planDefaults } from "@/data/annual-plan";
import { getSiteTexts, saveSiteTexts, type SiteTexts } from "@/services/siteContent";

export const Route = createFileRoute("/_authenticated/admin/tekstovi")({
  component: TextsPage,
});

type FieldDef = { key: string; label: string; rows?: number; multiline?: boolean; image?: boolean };
type Group = { title: string; fields: FieldDef[]; collapsible?: boolean };

const planValues: SiteTexts = Object.fromEntries(
  Object.entries(planDefaults).map(([key, value]) => [`plan.${key}`, value]),
);

const planFields: FieldDef[] = [
  { key: "shortcut", label: "Dugme u zaglavlju početne stranice" },
  { key: "title", label: "Naslov" },
  { key: "subtitle", label: "Podnaslov" },
  { key: "intro", label: "Uvod", multiline: true, rows: 5 },
  { key: "image", label: "Slika", image: true },
  { key: "alt", label: "Opis slike za čitače ekrana" },
  { key: "more", label: "Dugme za detalje" },
  { key: "benefitsTitle", label: "Naslov liste pogodnosti" },
  { key: "benefits", label: "Pogodnosti (jedna po redu)", multiline: true, rows: 13 },
  { key: "audienceTitle", label: "Naslov — kome je plan namenjen" },
  { key: "audience", label: "Kome je plan namenjen", multiline: true },
  { key: "optionsTitle", label: "Naslov ponude" },
  ...[1, 2, 3].flatMap((i) => [
    { key: `option${i}.duration`, label: `Opcija ${i} — trajanje ili vrsta programa` },
    { key: `option${i}.name`, label: `Opcija ${i} — naziv` },
    { key: `option${i}.description`, label: `Opcija ${i} — opis`, multiline: true },
    { key: `option${i}.price`, label: `Opcija ${i} — cena u evrima (samo broj)` },
  ]),
  { key: "option3.period", label: "Opcija 3 — period naplate" },
  { key: "discount", label: "Napomena o popustu", multiline: true },
  { key: "order", label: "Dugme za poručivanje" },
  { key: "sampleTitle", label: "Naslov besplatnog uzorka" },
  { key: "sample", label: "Opis uzorka", multiline: true },
  { key: "sampleButton", label: "Dugme za pristup uzorku" },
  { key: "sampleUrl", label: "Link do uzorka (https://…)" },
  { key: "monthsTitle", label: "Naslov mesečnog pregleda" },
  ...Array.from({ length: 12 }, (_, index) => index + 1).flatMap((i) => [
    { key: `month${i}.name`, label: `Mesec ${i} — naziv` },
    { key: `month${i}.description`, label: `Mesec ${i} — opis`, multiline: true },
  ]),
  { key: "purchaseTitle", label: "Naslov uputstva za poručivanje" },
  { key: "step1", label: "Korak 1 — uplata" },
  { key: "step2", label: "Korak 2 — potvrda" },
  { key: "receipt", label: "Uputstvo za čuvanje potvrde", multiline: true },
  { key: "step3", label: "Korak 3 — slanje potvrde" },
  { key: "step4", label: "Korak 4 — dostava" },
  { key: "delivery", label: "Uputstvo za dostavu", multiline: true },
  { key: "back", label: "Dugme za povratak" },
];

const groups: Group[] = [
  {
    title: "Hero",
    fields: [
      { key: "hero.title", label: "Glavni naslov" },
      { key: "hero.name", label: "Ime (zaglavlje i footer)" },
      { key: "hero.tagline", label: "Podnaslov", multiline: true },
      { key: "cta.bundles", label: "Dugme — Paketi" },
      { key: "cta.products", label: "Dugme — Proizvodi" },
      { key: "cta.consultations", label: "Dugme — Konsultacije" },
      { key: "cta.free", label: "Dugme — Besplatni sadržaj" },
      { key: "cta.testimonials", label: "Dugme — Iskustva roditelja" },
      { key: "cta.media", label: "Dugme — Gostovanja" },
    ],
  },
  {
    title: "O meni",
    fields: [
      { key: "about.title", label: "Naslov" },
      { key: "about.image", label: "Slika", image: true },
      { key: "about.text", label: "Tekst (jedan pasus po redu)", multiline: true },
      { key: "about.cta_label", label: "Tekst dugmeta" },
      { key: "about.cta_url", label: "Link dugmeta" },
    ],
  },
  {
    title: "Godišnji plan aktivnosti",
    collapsible: true,
    fields: planFields.map((field) => ({ ...field, key: `plan.${field.key}` })),
  },
  {
    title: "Paketi",
    fields: [
      { key: "bundles.title", label: "Naslov sekcije" },
      { key: "bundles.subtitle", label: "Podnaslov", multiline: true },
    ],
  },
  {
    title: "Proizvodi",
    fields: [
      { key: "products.title", label: "Naslov sekcije" },
      { key: "products.subtitle", label: "Podnaslov", multiline: true },
    ],
  },
  {
    title: "Konsultacije",
    fields: [
      { key: "consultations.title", label: "Naslov sekcije" },
      { key: "consultations.subtitle", label: "Podnaslov", multiline: true },
      { key: "consultations.card_text", label: "Tekst kartice", multiline: true },
      { key: "consultations.cta_label", label: "Tekst dugmeta" },
    ],
  },
  {
    title: "Besplatni sadržaj",
    fields: [
      { key: "free.title", label: "Naslov sekcije" },
      { key: "free.subtitle", label: "Podnaslov", multiline: true },
    ],
  },
  {
    title: "Iskustva roditelja",
    fields: [
      { key: "testimonials.title", label: "Naslov sekcije" },
      { key: "testimonials.subtitle", label: "Podnaslov", multiline: true },
    ],
  },
  {
    title: "Webinar",
    fields: [
      { key: "webinar.title", label: "Naslov sekcije" },
      { key: "webinar.register_label", label: "Tekst dugmeta za prijavu" },
      { key: "webinar.empty_title", label: "Naslov kada nema webinara" },
      { key: "webinar.empty_text", label: "Tekst kada nema webinara", multiline: true },
      { key: "webinar.empty_cta", label: "Tekst dugmeta ka Instagramu" },
    ],
  },
  {
    title: "Gostovanja i kontakt",
    fields: [
      { key: "media.title", label: "Naslov sekcije gostovanja" },
      { key: "media.subtitle", label: "Podnaslov", multiline: true },
      { key: "contact.title", label: "Naslov kontakt sekcije" },
      { key: "contact.subtitle", label: "Podnaslov kontakt sekcije", multiline: true },
      { key: "footer.text", label: "Footer — naziv" },
      { key: "footer.copyright", label: "Footer — prava" },
    ],
  },
];

function TextsPage() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [edits, setEdits] = useState<SiteTexts>({});
  const [saving, setSaving] = useState(false);

  const { data: saved, isError } = useQuery({
    queryKey: ["admin", "texts"],
    queryFn: getSiteTexts,
  });

  const set = (key: string, value: string) => setEdits((current) => ({ ...current, [key]: value }));

  async function handleSave() {
    if (!saved || saving) return;
    for (const [key, value] of Object.entries(edits)) {
      if (
        key.startsWith("plan.option") &&
        key.endsWith(".price") &&
        (!/^\d+([.,]\d{1,2})?$/.test(value.trim()) || Number(value.replace(",", ".")) <= 0)
      ) {
        toast.error("Unesi pozitivnu cenu u evrima bez oznake valute.");
        return;
      }
    }
    if (edits["plan.sampleUrl"] && !/^https:\/\/[^\s]+$/i.test(edits["plan.sampleUrl"])) {
      toast.error("Link do uzorka treba da počinje sa https://");
      return;
    }
    setSaving(true);
    try {
      await saveSiteTexts(edits);
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
      await router.invalidate();
      setEdits({});
      toast.success("Sačuvano ✓");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Čuvanje nije uspelo.");
    } finally {
      setSaving(false);
    }
  }

  if (!saved) {
    return (
      <AdminPage title="Tekstovi">{isError ? "Učitavanje nije uspelo." : "Učitavanje…"}</AdminPage>
    );
  }
  const texts = { ...planValues, ...saved, ...edits };

  return (
    <AdminPage
      title="Tekstovi"
      description="Sadržaj početne stranice i godišnjeg plana aktivnosti."
    >
      <fieldset className="min-w-0 space-y-5" disabled={saving}>
        {groups.map((group) => {
          const fields = (
            <div className="mt-4 space-y-4">
              {group.fields.map((field) =>
                field.image ? (
                  <FileField
                    key={field.key}
                    label={field.label}
                    folder="media"
                    value={texts[field.key] ?? ""}
                    onChange={(v) => set(field.key, v ?? "")}
                  />
                ) : field.multiline ? (
                  <TextareaField
                    key={field.key}
                    label={field.label}
                    rows={field.rows ?? 3}
                    value={texts[field.key] ?? ""}
                    onChange={(v) => set(field.key, v)}
                  />
                ) : (
                  <Field
                    key={field.key}
                    label={field.label}
                    value={texts[field.key] ?? ""}
                    onChange={(v) => set(field.key, v)}
                  />
                ),
              )}
            </div>
          );
          return (
            <Card key={group.title}>
              {group.collapsible ? (
                <details>
                  <summary className="cursor-pointer text-lg">{group.title}</summary>
                  {fields}
                </details>
              ) : (
                <>
                  <h2 className="text-lg">{group.title}</h2>
                  {fields}
                </>
              )}
            </Card>
          );
        })}
        <Button
          variant="hero"
          size="touch"
          onClick={handleSave}
          disabled={saving || !Object.keys(edits).length}
        >
          {saving ? "Čuvanje…" : "Sačuvaj"}
        </Button>
      </fieldset>
    </AdminPage>
  );
}
