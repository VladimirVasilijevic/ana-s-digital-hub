import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { CONTENT_UNAVAILABLE, readPublicResult } from "./public-content-result";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  const url = process.env["SUPABASE_URL"];
  if (!key || !url) {
    console.error("[public-content:configuration] Missing Supabase URL or publishable key");
    throw new Error(CONTENT_UNAVAILABLE);
  }
  return createClient<Database>(url, key, {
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
  for (const row of readPublicResult("site_content", site) ?? []) texts[row.key] = row.value;

  return {
    texts,
    contact: readPublicResult("contact_settings", contact) ?? null,
    payment: readPublicResult("payment_settings", payment) ?? null,
  };
});

/** Everything the homepage renders. */
export const getHomeContent = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = publicClient();
  const [products, bundles, freeResources, webinar, media, consultation, testimonials] =
    await Promise.all([
      supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("position", { ascending: true })
        .order("created_at", { ascending: false }),
      supabase
        .from("bundles")
        .select("*")
        .eq("is_active", true)
        .order("position", { ascending: true })
        .order("created_at", { ascending: false }),
      supabase
        .from("free_resources")
        .select("*")
        .eq("is_active", true)
        .order("position", { ascending: true })
        .order("created_at", { ascending: false }),
      supabase
        .from("webinars")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("media_appearances")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false }),
      supabase.rpc("get_public_consultation").maybeSingle(),
      supabase
        .from("testimonials")
        .select("id, quote, author")
        .eq("is_active", true)
        .order("position", { ascending: true })
        .order("created_at", { ascending: false }),
    ]);

  return {
    products: readPublicResult("products", products) ?? [],
    bundles: readPublicResult("bundles", bundles) ?? [],
    freeResources: readPublicResult("free_resources", freeResources) ?? [],
    webinar: readPublicResult("webinars", webinar) ?? null,
    media: readPublicResult("media_appearances", media) ?? [],
    consultation: readPublicResult("consultation", consultation) ?? null,
    testimonials: readPublicResult("testimonials", testimonials) ?? [],
  };
});

export const getProductBySlug = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => input)
  .handler(async ({ data }) => {
    const supabase = publicClient();
    const result = await supabase
      .from("products")
      .select("*")
      .eq("slug", data.slug)
      .eq("is_active", true)
      .maybeSingle();
    return readPublicResult("product", result) ?? null;
  });

export const getBundleBySlug = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => input)
  .handler(async ({ data }) => {
    const supabase = publicClient();
    const result = await supabase
      .from("bundles")
      .select("*")
      .eq("slug", data.slug)
      .eq("is_active", true)
      .maybeSingle();
    const bundle = readPublicResult("bundle", result);
    if (!bundle) return null;

    const linkResult = await supabase
      .from("bundle_products")
      .select("position, products(*)")
      .eq("bundle_id", bundle.id)
      .order("position", { ascending: true });

    const products = (readPublicResult("bundle_products", linkResult) ?? [])
      .map((link) => link.products)
      .filter((p): p is NonNullable<typeof p> => Boolean(p) && p!.is_active);

    let consultation = null;
    if (bundle.include_consultation) {
      const result = await supabase
        .rpc("get_public_consultation", { only_active: true })
        .maybeSingle();
      consultation = readPublicResult("bundle_consultation", result) ?? null;
    }

    return { bundle, products, consultation };
  });

export const getConsultation = createServerFn({ method: "GET" }).handler(async () => {
  const result = await publicClient().rpc("get_public_consultation").maybeSingle();
  return readPublicResult("consultation", result) ?? null;
});
