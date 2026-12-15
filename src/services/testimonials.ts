import { supabase } from "@/integrations/supabase/client";
import type { Testimonial, TestimonialInput } from "./types";

export async function listTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("position", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getTestimonial(id: string): Promise<Testimonial | null> {
  const { data, error } = await supabase.from("testimonials").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveTestimonial(id: string | null, input: TestimonialInput) {
  const query = id
    ? supabase.from("testimonials").update(input).eq("id", id).select().single()
    : supabase.from("testimonials").insert(input).select().single();
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function setTestimonialActive(id: string, isActive: boolean) {
  const { error } = await supabase.from("testimonials").update({ is_active: isActive }).eq("id", id);
  if (error) throw error;
}

export async function deleteTestimonial(id: string) {
  const { error } = await supabase.from("testimonials").delete().eq("id", id);
  if (error) throw error;
}
