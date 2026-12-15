CREATE TABLE public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quote text NOT NULL DEFAULT '',
  author text NOT NULL DEFAULT '',
  position integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.testimonials TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.testimonials TO authenticated;
CREATE POLICY "public reads active testimonials" ON public.testimonials FOR SELECT TO anon USING (is_active);
CREATE POLICY "read testimonials" ON public.testimonials FOR SELECT TO authenticated USING (is_active OR (select public.is_admin()));
CREATE POLICY "admin inserts testimonials" ON public.testimonials FOR INSERT TO authenticated WITH CHECK ((select public.is_admin()));
CREATE POLICY "admin updates testimonials" ON public.testimonials FOR UPDATE TO authenticated USING ((select public.is_admin())) WITH CHECK ((select public.is_admin()));
CREATE POLICY "admin deletes testimonials" ON public.testimonials FOR DELETE TO authenticated USING ((select public.is_admin()));
CREATE INDEX testimonials_active_position_idx ON public.testimonials (is_active, position);
CREATE TRIGGER testimonials_touch BEFORE UPDATE ON public.testimonials FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();