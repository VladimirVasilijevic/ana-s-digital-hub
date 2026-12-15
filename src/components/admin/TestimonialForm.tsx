import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AdminPage, Card, Field, TextareaField, ToggleField } from "@/components/admin/AdminUI";
import { Button } from "@/components/ui/button";
import { getTestimonial, saveTestimonial } from "@/services/testimonials";

const empty = { quote: "", author: "", position: "0", is_active: true };
type FormState = typeof empty;

export function TestimonialForm({ id }: { id?: string }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [form, setForm] = useState<FormState>(empty);
  const [ready, setReady] = useState(!id);
  const [saving, setSaving] = useState(false);

  useQuery({
    queryKey: ["admin", "testimonial", id],
    enabled: Boolean(id),
    queryFn: async () => {
      const t = await getTestimonial(id!);
      if (t) setForm({ quote: t.quote, author: t.author, position: String(t.position), is_active: t.is_active });
      setReady(true);
      return t;
    },
  });

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function handleSave() {
    if (!form.quote.trim()) {
      toast.error("Tekst iskustva je obavezan.");
      return;
    }
    setSaving(true);
    try {
      await saveTestimonial(id ?? null, {
        quote: form.quote.trim(),
        author: form.author.trim(),
        position: Number.parseInt(form.position, 10) || 0,
        is_active: form.is_active,
      });
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
      toast.success("Sačuvano ✓");
      navigate({ to: "/admin/iskustva" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Čuvanje nije uspelo.");
    } finally {
      setSaving(false);
    }
  }

  if (!ready) return <AdminPage title="Iskustvo">Učitavanje…</AdminPage>;

  return (
    <AdminPage title={id ? "Izmena iskustva" : "Novo iskustvo"}>
      <Card>
        <div className="space-y-4">
          <TextareaField
            label="Tekst iskustva"
            hint="Podebljaj reči ovako: **toliko ideja**"
            rows={6}
            value={form.quote}
            onChange={(v) => set("quote", v)}
          />
          <Field label="Potpis" placeholder="H. R." value={form.author} onChange={(v) => set("author", v)} />
          <Field
            label="Redosled"
            hint="Manji broj se prikazuje prvi."
            value={form.position}
            onChange={(v) => set("position", v)}
          />
          <ToggleField label="Prikaži na početnoj" checked={form.is_active} onChange={(v) => set("is_active", v)} />
        </div>
        <div className="mt-5 flex gap-2">
          <Button variant="hero" size="touch" onClick={handleSave} disabled={saving}>
            {saving ? "Čuvanje…" : "Sačuvaj"}
          </Button>
          <Button variant="quiet" size="touch" onClick={() => navigate({ to: "/admin/iskustva" })}>
            Otkaži
          </Button>
        </div>
      </Card>
    </AdminPage>
  );
}
