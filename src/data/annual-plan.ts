import { mediaUrl } from "@/lib/media-url";

const months = [
  ["Januar", "Zima, hibernacija, globus, kopno i voda, prva slova, crveni štapovi."],
  ["Februar", "Ljubav, boje, brojevi, geografija kontinenata, muzika."],
  ["Mart", "Proleće, biljke, klijanje, merenje, priprema za pisanje."],
  ["April", "Životni ciklusi, insekti, geometrija, pokret."],
  ["Maj", "Voda, more, morske životinje, decimalni sistem, umetnost."],
  ["Jun", "Letnja priroda, voće i povrće, vreme, priprema za čitanje."],
  ["Jul", "Sunce, svetlost, senke, fizika kroz igru, samostalnost."],
  ["Avgust", "Životinje sveta, karte, globus kao nova tema, matematika."],
  ["Septembar", "Jesen, listovi, drveće, slovni zvuci, sortiranje."],
  ["Oktobar", "Zemlja i kosmos, planete, zvezde, geometrija tela."],
  ["Novembar", "Hrana, kuvanje, praktični život, merenje, zahvalnost."],
  [
    "Decembar",
    "Zima ponovo, ali sa novim slojem znanja – poređenje sa januarom, portfolio, proslava godine.",
  ],
];

export const planDefaults: Record<string, string> = {
  shortcut: "Godišnji plan",
  title: "Godišnji plan aktivnosti",
  subtitle: "Montessori u tvom domu",
  intro:
    "Praktičan, strukturiran vodič za roditelje koji žele da Montessori princip Marije Montesori primene kod kuće bez nagađanja, skupih materijala i stresa. Svaki mesec donosi jasan plan aktivnosti, detaljna objašnjenja i evaluaciju napretka, kako bi igra kod kuće imala smisao, ritam i podršku razvoju deteta.",
  image: "asset:godisnji-plan",
  alt: "Godišnji plan aktivnosti – Montessori u tvom domu",
  more: "Saznaj više →",
  benefitsTitle: "Šta dobijaš u planu:",
  benefits: `Plan aktivnosti za svaki mesec (od januara do decembra)
Jasna objašnjenja svake aktivnosti i pravila igre
Evaluaciju na kraju ciklusa za praćenje napretka i prilagođavanje rutini
Uvod u Montessori pristup u vašem domu (kako da pripremiš prostor i ulogu odraslog)
Četiri nedeljne datoteke sa kompletnim aktivnostima po oblastima – jezik, matematika, biologija, geografija, pokret, umetnost, praktični život kao iz primera koji se nalazi na kraju.
Prezentacije korak po korak napisane tako da ih može voditi i tata bez Montessori obuke.
Predloge materijala sa jeftinim alternativama za sve kao i sve potrebne kartice za štampu.`,
  audienceTitle: "Za koga je ovaj proizvod:",
  audience:
    "Za roditelje koji žele da zavire u proverenu praksu rada sa decom, imaju spreman okvir za celu godinu i u Premium varijanti budu deo podržavajuće zajednice.",
  optionsTitle: "Izaberi opciju koja ti najviše odgovara:",
  "option1.duration": "Program u trajanju od jednog meseca",
  "option1.name": "Probaj kako radi",
  "option1.description":
    "Idealno ako želiš da testiraš sistem u praksi, vidiš reakcije deteta i proveriš kako se plan uklapa u vašu svakodnevicu.",
  "option1.price": "50",
  "option2.duration": "Program u trajanju od tri meseca",
  "option2.name": "Pretplati se i uštedi",
  "option2.description":
    "Odličan izbor za građenje kontinuiteta i navika tokom kvartala, uz povoljniju cenu u odnosu na pojedinačnu kupovinu.",
  "option2.price": "120",
  "option3.duration": "Premium / Zajednica",
  "option3.name": "Postani deo zajednice",
  "option3.description":
    "Za roditelje koji žele punu podršku i razmenu iskustava: uključuje godišnji plan aktivnosti, mesečnu evaluaciju, 1x mesečno Zoom poziv uživo sa Anom i pristup WhatsApp zajednici.",
  "option3.price": "90",
  "option3.period": "mesečno",
  discount:
    "Za kupovinu više meseci unapred dobijaš popust. Pre uplate kontaktiraj Anu za tačan iznos.",
  order: "Poruči →",
  sampleTitle: "Želiš prvo da isprobaš?",
  sample:
    "Kao besplatni uvodni uzorak dostupna je prva nedelja januara (sa uvodom, pravilima igara i evaluacijom).",
  sampleButton: "Preuzmi besplatni uzorak →",
  sampleUrl: "https://drive.google.com/drive/folders/1pZDoMfPVhJt-YGJ345EoJ5p_6Yzzy3Vn",
  monthsTitle: "Kratak opis svakog meseca:",
  ...Object.fromEntries(
    months.flatMap(([name, description], i) => [
      [`month${i + 1}.name`, name],
      [`month${i + 1}.description`, description],
    ]),
  ),
  purchaseTitle: "Kako da poručiš?",
  step1: "1. Uplati iznos na račun",
  step2: "2. Sačuvaj potvrdu o uplati",
  receipt: "Slika ili PDF potvrde iz banke / mobilne aplikacije.",
  step3: "3. Pošalji potvrdu Ani",
  step4: "4. Ana ti šalje materijale",
  delivery:
    "Ana ti šalje materijale za izabrani program, a za Premium i uputstva za pristup WhatsApp zajednici i Zoom pozivima.",
  back: "← Nazad na početnu",
};

export function annualPlan(texts: Record<string, string> = {}) {
  function read(key: string) {
    return texts[`plan.${key}`]?.trim() || planDefaults[key]!;
  }
  const options = [1, 2, 3].map((index) => {
    const prefix = `option${index}.`;
    const price = Number(read(prefix + "price").replace(",", "."));
    return {
      duration: read(prefix + "duration"),
      name: read(prefix + "name"),
      description: read(prefix + "description"),
      price: Number.isFinite(price) && price > 0 ? price : Number(planDefaults[prefix + "price"]),
      period: index === 3 ? read(prefix + "period") : "",
    };
  });
  return {
    shortcut: read("shortcut"),
    title: read("title"),
    subtitle: read("subtitle"),
    intro: read("intro"),
    image: mediaUrl(read("image")) || mediaUrl(planDefaults["image"])!,
    alt: read("alt"),
    more: read("more"),
    benefitsTitle: read("benefitsTitle"),
    benefits: read("benefits"),
    audienceTitle: read("audienceTitle"),
    audience: read("audience"),
    optionsTitle: read("optionsTitle"),
    options,
    discount: read("discount"),
    order: read("order"),
    sampleTitle: read("sampleTitle"),
    sample: read("sample"),
    sampleButton: read("sampleButton"),
    sampleUrl: read("sampleUrl"),
    monthsTitle: read("monthsTitle"),
    months: months.map((_, i) => ({
      name: read(`month${i + 1}.name`),
      description: read(`month${i + 1}.description`),
    })),
    purchaseTitle: read("purchaseTitle"),
    step1: read("step1"),
    step2: read("step2"),
    receipt: read("receipt"),
    step3: read("step3"),
    step4: read("step4"),
    delivery: read("delivery"),
    back: read("back"),
  };
}
