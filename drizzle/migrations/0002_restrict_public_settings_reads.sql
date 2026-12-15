DROP POLICY IF EXISTS "public reads contact settings" ON public.contact_settings;
DROP POLICY IF EXISTS "public reads payment settings" ON public.payment_settings;
DROP POLICY IF EXISTS "public reads consultation" ON public.consultation;

CREATE OR REPLACE FUNCTION public.get_public_contact_settings()
RETURNS SETOF public.contact_settings LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT * FROM public.contact_settings ORDER BY updated_at DESC LIMIT 1 $$;

CREATE OR REPLACE FUNCTION public.get_public_payment_settings()
RETURNS SETOF public.payment_settings LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT * FROM public.payment_settings ORDER BY updated_at DESC LIMIT 1 $$;

CREATE OR REPLACE FUNCTION public.get_public_consultation(only_active boolean DEFAULT false)
RETURNS SETOF public.consultation LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT * FROM public.consultation WHERE (NOT only_active OR is_active) ORDER BY updated_at DESC LIMIT 1 $$;

GRANT EXECUTE ON FUNCTION public.get_public_contact_settings() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_public_payment_settings() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_public_consultation(boolean) TO anon, authenticated;

DROP POLICY IF EXISTS "content readable" ON storage.objects;
CREATE POLICY "public reads site content files" ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id = 'content' AND (storage.foldername(name))[1] IN ('products','free-content','media'));