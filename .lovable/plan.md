# Montessori naslov, sekcija „Iskustva roditelja” i admin za iskustva

## Šta se menja na početnoj stranici
1. Glavni naslov „Ana Vaspitač praktični saveti za roditelje” postaje **„Dobro došli u Montessori svet”**. Naslov u Google pretrazi i tabu pregledača ostaje isti (radi SEO), osim ako ne kažete drugačije.
2. Sekcija **Webinar** se sakriva (kod i admin za webinare ostaju, samo se ne prikazuju). Dugme „Webinar” u brzoj navigaciji zamenjuje se dugmetom **„Iskustva roditelja”**.
3. Na mestu Webinara dolazi nova sekcija **„Iskustva roditelja”**, po uzoru na sliku:
   - kartice u 3 kolone na računaru, 1 kolona na telefonu
   - mekana bež/topla pozadina kartice, zaobljeni uglovi, centriran tekst
   - znak navoda „ gore, tekst iskustva, ispod potpis (npr. „– H. R.”)
   - podebljani delovi teksta: u adminu se reči označe sa `**ovako**`
   - sekcija se prikazuje samo ako postoji bar jedno aktivno iskustvo

## Admin
- Nova stavka menija **„Iskustva”**: lista, dodavanje, izmena, brisanje, uključi/isključi prikaz i redosled.
- Polja: tekst iskustva, potpis (inicijali), redosled, aktivno.
- Naslov i podnaslov sekcije menjaju se u „Tekstovi”, kao i za ostale sekcije.

## Technical details
- Nova tabela `testimonials` (id, quote, author, position int default 0, is_active bool default true, created_at, updated_at) + `touch_updated_at` trigger; RLS: anon/authenticated čitaju aktivne, admin (`is_admin()`) sve i piše.
- `getHomeContent` učitava aktivna iskustva sortirana po `position`.
- `src/services/testimonials.ts`, `TestimonialForm.tsx`, rute `admin.iskustva.index/novi/$id.tsx`, `TestimonialCard.tsx`.
- Nova boja kartice kao token u `src/styles.css`; jednostavan parser `**...**` → `<strong>`.
- Webinar blok u `index.tsx` uklonjen iz prikaza; anchor `#iskustva`.
