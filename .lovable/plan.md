# Redosled paketa i proizvoda

U adminu (Paketi i Proizvodi) dobijaš dugmad **↑ / ↓** pored svake stavke. Kako ih poređaš, tako se prikazuju na početnoj stranici. Novi paket ili proizvod ide na kraj liste.

Postojeći redosled ostaje isti kao sada (najnoviji prvi), pa se na sajtu ništa ne pomera dok ga ne promeniš.

## Veličina promene

Mala do srednja: jedna izmena baze i izmene na 4 mesta u kodu. Izgled sajta se ne menja.

## Rizici

- Nizak. Postojeće stavke dobijaju redni broj po današnjem redosledu, pa prvi prikaz ostaje isti.
- Ako dve stavke slučajno dobiju isti broj, redosled između njih određuje datum (bez greške na sajtu).
- Redosled proizvoda **unutar** jednog paketa već postoji i ne menja se.

## Tehnički deo

- Migracija: kolona `position integer not null default 0` na `products` i `bundles`; popuna po `created_at desc` (row_number).
- `getHomeContent`: `order("position").order("created_at", desc)` za oba.
- `services/products.ts` i `bundles.ts`: isti redosled u listi + `moveProduct/moveBundle` (zamena `position` sa susednom stavkom); nova stavka dobija `max(position)+1`.
- `admin.proizvodi.index.tsx` i `admin.paketi.index.tsx`: dugmad ↑/↓ u `RowActions`.
