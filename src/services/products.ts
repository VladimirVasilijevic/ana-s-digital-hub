import { supabase } from "@/integrations/supabase/client";
import type { Product, ProductInput } from "./types";

export async function listProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("position", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getProduct(id: string): Promise<Product | null> {
  const { data, error } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveProduct(id: string | null, input: ProductInput): Promise<Product> {
  const query = id
    ? supabase.from("products").update(input).eq("id", id).select().single()
    : supabase.from("products").insert({ ...input, position: input.position ?? (await nextPosition()) }).select().single();
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function setProductActive(id: string, isActive: boolean) {
  const { error } = await supabase.from("products").update({ is_active: isActive }).eq("id", id);
  if (error) throw error;
}

export async function deleteProduct(id: string) {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}

async function nextPosition() {
  const { data } = await supabase
    .from("products")
    .select("position")
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();
  return (data?.position ?? 0) + 1;
}

/** Move an item one step up/down in the given (already ordered) list and renumber. */
export async function moveProduct(list: Product[], index: number, dir: -1 | 1) {
  const a = list[index];
  const b = list[index + dir];
  if (!a || !b) return;
  const ordered = list.map((x, i) => (i === index ? b : i === index + dir ? a : x));
  for (const [i, x] of ordered.entries()) {
    if (x.position === i + 1) continue;
    const { error } = await supabase.from("products").update({ position: i + 1 }).eq("id", x.id);
    if (error) throw error;
  }
}
