# Montessori naslov, sekcija „Iskustva roditelja” i admin za iskustva

## Šta se menja na početnoj stranici
1. Glavni naslov „Ana Vaspitač praktični saveti za roditelje” postaje **„Dobro došli u Montessori svet”**. Isti naslov dobijaju i tab pregledača i Google pretraga (naslov stranice, deljenje na mrežama, opis sajta). Google će novi naslov prikazati posle sledećeg indeksiranja.
2. Sekcija **Webinar** se sakriva (kod i admin za webinare ostaju, samo se ne prikazuju). Dugme „Webinar” u brzoj navigaciji zamenjuje se dugmetom **„Iskustva roditelja”**.
3. Na mestu Webinara dolazi nova sekcija **„Iskustva roditelja”**, po uzoru na sliku:
   - kartice u 3 kolone na računaru, 1 kolona na telefonu
   - stil kartica isti kao postojeće kartice na sajtu (iste boje, ivice, senka, zaobljenje), samo raspored po uzoru na sliku: centriran tekst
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
- Kartice koriste postojeće klase (`rounded-2xl border border-border bg-card shadow-soft`), bez novih boja; jednostavan parser `**...**` → `<strong>`.
- `head` u `index.tsx` i `site.title`: "Dobro došli u Montessori svet | Ana Vaspitač"; h1 "Dobro došli u Montessori svet".
- Webinar blok u `index.tsx` uklonjen iz prikaza; anchor `#iskustva`.
