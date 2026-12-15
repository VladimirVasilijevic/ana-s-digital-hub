import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

/** Texts, contact and payment settings — needed on every page. */
export const getGlobalContent = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = publicClient();
  const [site, contact, payment] = await Promise.all([
    supabase.from("site_content").select("key, value"),
    supabase.rpc("get_public_contact_settings").maybeSingle(),
    supabase.rpc("get_public_payment_settings").maybeSingle(),
  ]);

  const texts: Record<string, string> = {};
  for (const row of site.data ?? []) texts[row.key] = row.value;

  return { texts, contact: contact.data ?? null, payment: payment.data ?? null };
});

/** Everything the homepage renders. */
export const getHomeContent = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = publicClient();
  const [products, bundles, freeResources, webinar, media, consultation, testimonials] = await Promise.all([
    supabase.from("products").select("*").eq("is_active", true).order("position", { ascending: true }).order("created_at", { ascending: false }),
    supabase.from("bundles").select("*").eq("is_active", true).order("position", { ascending: true }).order("created_at", { ascending: false }),
    supabase.from("free_resources").select("*").eq("is_active", true).order("position", { ascending: true }).order("created_at", { ascending: false }),
    supabase
      .from("webinars")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase.from("media_appearances").select("*").eq("is_active", true).order("created_at", { ascending: false }),
    supabase.rpc("get_public_consultation").maybeSingle(),
    supabase
      .from("testimonials")
      .select("id, quote, author")
      .eq("is_active", true)
      .order("position", { ascending: true })
      .order("created_at", { ascending: false }),
  ]);

  return {
    products: products.data ?? [],
    bundles: bundles.data ?? [],
    freeResources: freeResources.data ?? [],
    webinar: webinar.data ?? null,
    media: media.data ?? [],
    consultation: consultation.data ?? null,
    testimonials: testimonials.data ?? [],
  };
});

export const getProductBySlug = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => input)
  .handler(async ({ data }) => {
    const supabase = publicClient();
    const { data: product } = await supabase
      .from("products")
      .select("*")
      .eq("slug", data.slug)
      .eq("is_active", true)
      .maybeSingle();
    return product ?? null;
  });

export const getBundleBySlug = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => input)
  .handler(async ({ data }) => {
    const supabase = publicClient();
    const { data: bundle } = await supabase
      .from("bundles")
      .select("*")
      .eq("slug", data.slug)
      .eq("is_active", true)
      .maybeSingle();
    if (!bundle) return null;

    const { data: links } = await supabase
      .from("bundle_products")
      .select("position, products(*)")
      .eq("bundle_id", bundle.id)
      .order("position", { ascending: true });

    const products = (links ?? [])
      .map((link) => link.products)
      .filter((p): p is NonNullable<typeof p> => Boolean(p) && p!.is_active);

    let consultation = null;
    if (bundle.include_consultation) {
      const { data } = await supabase.rpc("get_public_consultation", { only_active: true }).maybeSingle();
      consultation = data ?? null;
    }

    return { bundle, products, consultation };
  });

export const getConsultation = createServerFn({ method: "GET" }).handler(async () => {
  const { data } = await publicClient().rpc("get_public_consultation").maybeSingle();
  return data ?? null;
});
