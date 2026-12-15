ALTER TABLE public.products ADD COLUMN position integer NOT NULL DEFAULT 0;
ALTER TABLE public.bundles ADD COLUMN position integer NOT NULL DEFAULT 0;
UPDATE public.products p SET position = r.rn FROM (SELECT id, row_number() OVER (ORDER BY created_at DESC) rn FROM public.products) r WHERE p.id = r.id;
UPDATE public.bundles b SET position = r.rn FROM (SELECT id, row_number() OVER (ORDER BY created_at DESC) rn FROM public.bundles) r WHERE b.id = r.id;