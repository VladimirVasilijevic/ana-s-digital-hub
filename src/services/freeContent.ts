import { supabase } from "@/integrations/supabase/client";
import type { FreeResource, FreeResourceInput } from "./types";

export async function listFreeResources(): Promise<FreeResource[]> {
  const { data, error } = await supabase
    .from("free_resources")
    .select("*")
    .order("position", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getFreeResource(id: string): Promise<FreeResource | null> {
  const { data, error } = await supabase.from("free_resources").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveFreeResource(id: string | null, input: FreeResourceInput) {
  const query = id
    ? supabase.from("free_resources").update(input).eq("id", id).select().single()
    : supabase.from("free_resources").insert({ ...input, position: (input as { position?: number }).position ?? (await nextPosition()) }).select().single();
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function setFreeResourceActive(id: string, isActive: boolean) {
  const { error } = await supabase.from("free_resources").update({ is_active: isActive }).eq("id", id);
  if (error) throw error;
}

export async function deleteFreeResource(id: string) {
  const { error } = await supabase.from("free_resources").delete().eq("id", id);
  if (error) throw error;
}

async function nextPosition() {
  const { data } = await supabase
    .from("free_resources")
    .select("position")
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();
  return (data?.position ?? 0) + 1;
}

/** Move an item one step up/down in the given (already ordered) list and renumber. */
export async function moveFreeResource(list: FreeResource[], index: number, dir: -1 | 1) {
  const a = list[index];
  const b = list[index + dir];
  if (!a || !b) return;
  const ordered = list.map((x, i) => (i === index ? b : i === index + dir ? a : x));
  for (const [i, x] of ordered.entries()) {
    if (x.position === i + 1) continue;
    const { error } = await supabase.from("free_resources").update({ position: i + 1 }).eq("id", x.id);
    if (error) throw error;
  }
}
