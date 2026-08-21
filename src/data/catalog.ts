import { assetUrl } from "@/lib/utils";

export type Lang = "sk" | "en";
export type Localized = { sk: string; en: string };
export type Medium =
  | "oil"
  | "acrylic"
  | "watercolor"
  | "gouache"
  | "graphics"
  | "mixed"
  | "ceramic";
export type Motif = "landscape" | "people" | "still-life" | "abstract" | "animals";
export type Availability = "available" | "sold" | "reserved";
export type Generation = "young" | "established";

export interface Artist {
  slug: string;
  name: string;
  born?: number;
  generation: Generation;
  bio: Localized;
}

export interface Work {
  slug: string;
  title: string;
  artistSlug: string;
  year: number;
  widthCm: number;
  heightCm: number;
  medium: Medium;
  mediumLabel: Localized;
  motif: Motif;
  price: number | null;
  availability: Availability;
  framed: boolean;
  image: string;
  description: Localized;
  featured?: boolean;
  rentable?: boolean;
  exhibitionSlug?: string;
}

export interface Exhibition {
  slug: string;
  title: Localized;
  artists: string[];
  curator: string;
  start: string;
  end: string;
  status: "current" | "upcoming" | "past";
  image: string;
  venue: Localized;
  excerpt: Localized;
  body: Localized;
}

export interface EventItem {
  slug: string;
  title: Localized;
  date: string;
  time: string;
  kind: "brunch" | "talk" | "tour" | "workshop";
  venue: Localized;
  priceFrom?: number;
  priceTo?: number;
  image: string;
  excerpt: Localized;
  body: Localized;
  ticketable?: boolean;
}

export interface RentalPlan {
  id: "basic" | "standard" | "premium";
  name: Localized;
  priceMonth: number;
  works: Localized;
  points: Localized[];
}

export const GALLERY = {
  name: "DOT.",
  full: "DOT. Contemporary",
  email: "info@dotgallery.sk",
  phone: "+421 948 663 007",
  phoneHref: "tel:+421948663007",
  address: {
    sk: "Jurkovičova tepláreň, Bottova 1, Bratislava",
    en: "Jurkovič Heating Plant, Bottova 1, Bratislava",
  },
  hours: {
    sk: "Po–Pia 10.00–16.00 · So, Ne zatvorené",
    en: "Mon–Fri 10:00–16:00 · Sat, Sun closed",
  },
  company: "Artrent s.r.o.",
  ico: "50 530 461",
  dic: "2120371330",
  icDph: "SK2120371330",
  iban: "SK81 1100 0000 0029 4802 9739",
  foundedGallery: 2015,
  foundedArtbase: 2016,
};

export const mediumCopy: Record<Medium, Localized> = {
  oil: { sk: "olej na plátne", en: "oil on canvas" },
  acrylic: { sk: "akryl na plátne", en: "acrylic on canvas" },
  watercolor: { sk: "akvarel na papieri", en: "watercolor on paper" },
  gouache: { sk: "gvaš na šepsovanej doske", en: "gouache on primed board" },
  graphics: { sk: "grafika", en: "print / graphics" },
  mixed: { sk: "zmiešaná technika", en: "mixed media" },
  ceramic: { sk: "ručne maľovaná keramika", en: "hand-painted ceramic" },
};

export const motifCopy: Record<Motif, Localized> = {
  landscape: { sk: "Krajina", en: "Landscape" },
  people: { sk: "Ľudia", en: "People" },
  "still-life": { sk: "Zátišie", en: "Still life" },
  abstract: { sk: "Abstrakcia", en: "Abstract" },
  animals: { sk: "Zvieratá", en: "Animals" },
};

export const artists: Artist[] = [
  {
    slug: "lucia-olenova",
    name: "Lucia Oleňová",
    born: 1992,
    generation: "young",
    bio: {
      sk: "Maliarka krajiny a prírodných procesov. Maľba roka VÚB 2019, absolventka VŠVU u Ivana Csudaia. Krajinu nevníma ako motív, ale ako živý organizmus rastu, rozpadu a obnovy.",
      en: "Painter of landscape and natural process. Winner of VÚB Painting of the Year 2019, Academy of Fine Arts Bratislava. Landscape in her work is a living organism of growth, decay and renewal.",
    },
  },
  {
    slug: "alexandra-hrehova",
    name: "Alexandra Hrehová",
    generation: "young",
    bio: {
      sk: "Expresívna maliarka, ktorá pracuje s telom, jazykom a feministickou ikonografiou. Veľké formáty, silný gestický rukopis.",
      en: "Expressive painter working with the body, language and feminist iconography. Large formats, a strong gestural hand.",
    },
  },
  {
    slug: "lucia-zitnayova",
    name: "Lucia Žitnayová",
    generation: "young",
    bio: {
      sk: "Autorka sérií Time maps a Craquelure. Mapuje čas cez vrstvy, praskliny a topografiu povrchu.",
      en: "Author of the Time maps and Craquelure series. She charts time through layers, cracks and surface topography.",
    },
  },
  {
    slug: "patricia-koysova",
    name: "Patrícia Koyšová",
    generation: "young",
    bio: {
      sk: "Abstraktná maliarka organických sietí a farebných polí. Pictura vitalis — maľba ako živý systém.",
      en: "Abstract painter of organic networks and colour fields. Pictura vitalis — painting as a living system.",
    },
  },
  {
    slug: "gabriela-halas",
    name: "Gabriela Halás",
    generation: "young",
    bio: {
      sk: "Konceptuálna maliarka, často v dvojici s Alexandrou Hrehovou. Témy tieňa, poznania a kolektívneho tela.",
      en: "Conceptual painter, often in dialogue with Alexandra Hrehová. Themes of shadow, knowing and the collective body.",
    },
  },
  {
    slug: "ivana-satekova",
    name: "Ivana Šáteková",
    generation: "established",
    bio: {
      sk: "Maliarka, kresliarka a autorka keramiky. Diela v zbierkach SNG. Figurálne scény s tichým humorom a presnou kresbou.",
      en: "Painter, draughtswoman and ceramicist. Works in the collections of the Slovak National Gallery. Figurative scenes with quiet humour.",
    },
  },
  {
    slug: "lubomira-sekerasova",
    name: "Ľubomíra Sekerášová",
    generation: "young",
    bio: {
      sk: "Temné poetické obrazy a filter-cykly. Rodný domov, tvrdosť aj ticho — vizuálny jazyk, ktorý prerozpráva celý život.",
      en: "Dark poetic paintings and filter cycles. Home, hardness and hush — a visual language that retells a whole life.",
    },
  },
  {
    slug: "martin-lukac",
    name: "Martin Lukáč",
    generation: "established",
    bio: {
      sk: "Maliar medzi popom, gestom a pamäťou vizuálnej kultúry. Veľké formáty, ostro rezaná farba.",
      en: "A painter between pop, gesture and the memory of visual culture. Large formats, sharply cut colour.",
    },
  },
  {
    slug: "tomas-jetela",
    name: "Tomáš Jetela",
    generation: "established",
    bio: {
      sk: "Krajinár imaginárnych hájov a južného svetla. Maľba ako spomienka, ktorá sa neudiala.",
      en: "Painter of imaginary groves and southern light. Painting as a memory that never quite happened.",
    },
  },
  {
    slug: "robert-bielik",
    name: "Robert Bielik",
    generation: "established",
    bio: {
      sk: "Maliar tatranských a vnútorných krajín. Zelené pleso, hmla, ticho vysokohorskej vody.",
      en: "Painter of Tatra and interior landscapes. Mountain tarns, mist, the hush of high water.",
    },
  },
  {
    slug: "natalia-okolicsanyiova",
    name: "Natália Okolicsányiová",
    generation: "young",
    bio: {
      sk: "Tiché, mierne nereálne zátišia a objekty na hranici figúry.",
      en: "Quiet, slightly unreal still lifes and objects on the edge of figure.",
    },
  },
  {
    slug: "eva-fajcikova",
    name: "Eva Fajčíková",
    generation: "young",
    bio: {
      sk: "Intimné formáty, zvieratá a rozprávkové posuny reality.",
      en: "Intimate formats, animals and fairy-tale shifts of reality.",
    },
  },
  {
    slug: "jarmila-sabova-dzuppova",
    name: "Jarmila Sabová Džuppová",
    generation: "established",
    bio: {
      sk: "Kresba a maľba na papieri, scény z letných táborov a slovenského vidieka. Diela v zbierkach SNG.",
      en: "Drawing and painting on paper — summer camps and the Slovak countryside. Works in the SNG collections.",
    },
  },
  {
    slug: "rastislav-podhorsky",
    name: "Rastislav Podhorský",
    generation: "established",
    bio: {
      sk: "Maliar, ktorého diela boli vystavené v DOT. v Jurkovičovej teplárni. Sústredená, tichá maľba.",
      en: "Painter shown at DOT. in the Jurkovič Heating Plant. Concentrated, quiet painting.",
    },
  },
];

const d = (sk: string, en: string): Localized => ({ sk, en });

export const works: Work[] = [
  {
    slug: "olenova-na-plazi",
    title: "Na pláži pri Étretate",
    artistSlug: "lucia-olenova",
    year: 2026,
    widthCm: 60,
    heightCm: 40,
    medium: "watercolor",
    mediumLabel: mediumCopy.watercolor,
    motif: "landscape",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/olenova-beach.jpg",
    featured: true,
    exhibitionSlug: "utisenie",
    description: d(
      "Akvarel z plenéru na normandskom pobreží. Kriedové svetlo, mokré kamene, more, ktoré sa ešte nezačalo rozprávať.",
      "A plein-air watercolor from the Normandy coast. Chalk light, wet stones, a sea that has not started speaking yet.",
    ),
  },
  {
    slug: "olenova-normandia",
    title: "Normandia",
    artistSlug: "lucia-olenova",
    year: 2026,
    widthCm: 60,
    heightCm: 40,
    medium: "watercolor",
    mediumLabel: mediumCopy.watercolor,
    motif: "landscape",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/olenova-normandia.jpg",
    featured: true,
    exhibitionSlug: "utisenie",
    description: d(
      "Štúdia pobrežia, kde sa krajina správa ako organizmus — rast, erózia, obnova v jednej vrstve pigmentu.",
      "A coastal study where landscape behaves as an organism — growth, erosion, renewal in a single layer of pigment.",
    ),
  },
  {
    slug: "olenova-etretat",
    title: "Étretat",
    artistSlug: "lucia-olenova",
    year: 2026,
    widthCm: 60,
    heightCm: 40,
    medium: "watercolor",
    mediumLabel: mediumCopy.watercolor,
    motif: "landscape",
    price: null,
    availability: "available",
    framed: false,
    image: "/images/exhibition.jpg",
    exhibitionSlug: "utisenie",
    description: d(
      "Oblúk kriedového útesu ako dych. Papier nesie hmlu aj soľ.",
      "The chalk-cliff arch as a breath. The paper carries both mist and salt.",
    ),
  },
  {
    slug: "olenova-etretat-normandia",
    title: "Étretat Normandia",
    artistSlug: "lucia-olenova",
    year: 2026,
    widthCm: 60,
    heightCm: 40,
    medium: "watercolor",
    mediumLabel: mediumCopy.watercolor,
    motif: "landscape",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/olenova-etretat-2.jpg",
    exhibitionSlug: "utisenie",
    description: d(
      "Ďalší záznam toho istého miesta. Oleňová sa k lokalitám vracia, kým z nich nevyjde ticho.",
      "Another record of the same place. Oleňová returns to a site until quiet comes out of it.",
    ),
  },
  {
    slug: "olenova-kosatec",
    title: "Kosatec biely",
    artistSlug: "lucia-olenova",
    year: 2025,
    widthCm: 200,
    heightCm: 210,
    medium: "oil",
    mediumLabel: mediumCopy.oil,
    motif: "landscape",
    price: 4950,
    availability: "available",
    framed: false,
    image: "/works/olenova-kosatec.jpg",
    featured: true,
    rentable: true,
    description: d(
      "Veľký formát bieleho kosatca. Rastlina ako architektúra, nie ako zátišie.",
      "A large-format white iris. The plant as architecture, not as still life.",
    ),
  },
  {
    slug: "olenova-brisbane",
    title: "Brisbane",
    artistSlug: "lucia-olenova",
    year: 2024,
    widthCm: 110,
    heightCm: 90,
    medium: "oil",
    mediumLabel: mediumCopy.oil,
    motif: "landscape",
    price: null,
    availability: "sold",
    framed: false,
    image: "/works/olenova-brisbane.jpg",
    description: d(
      "Subtropická vegetácia a horúci vzduch. Dielo je predané, zostáva v archíve predaja.",
      "Subtropical vegetation and heat haze. Sold — kept in the sales archive.",
    ),
  },
  {
    slug: "zitnayova-maps-vii",
    title: "Time maps VII.",
    artistSlug: "lucia-zitnayova",
    year: 2025,
    widthCm: 47,
    heightCm: 60,
    medium: "mixed",
    mediumLabel: mediumCopy.mixed,
    motif: "abstract",
    price: 873,
    availability: "available",
    framed: false,
    image: "/works/zitnayova-maps.jpg",
    featured: true,
    rentable: true,
    description: d(
      "Mapa času ako popraskaný terén. Vrstvy, ktoré sa dajú čítať ako vrstevnice.",
      "A map of time as cracked terrain. Layers that read like contour lines.",
    ),
  },
  {
    slug: "zitnayova-maps-v",
    title: "Time maps V.",
    artistSlug: "lucia-zitnayova",
    year: 2025,
    widthCm: 60,
    heightCm: 80,
    medium: "mixed",
    mediumLabel: mediumCopy.mixed,
    motif: "abstract",
    price: 1146,
    availability: "available",
    framed: false,
    image: "/works/zitnayova-maps-v.jpg",
    rentable: true,
    description: d(
      "Pokračovanie série Time maps. Okrová, hrdza, grafit.",
      "Continuation of the Time maps series. Ochre, rust, graphite.",
    ),
  },
  {
    slug: "zitnayova-maps-iv",
    title: "Time maps IV.",
    artistSlug: "lucia-zitnayova",
    year: 2025,
    widthCm: 60,
    heightCm: 80,
    medium: "mixed",
    mediumLabel: mediumCopy.mixed,
    motif: "abstract",
    price: 1146,
    availability: "available",
    framed: false,
    image: "/works/zitnayova-maps-iv.jpg",
    description: d("Štvrtý list mapy. Svetlejší terén, rovnaký čas.", "The fourth sheet of the map. Paler ground, the same time."),
  },
  {
    slug: "zitnayova-maps-iii",
    title: "Time maps III.",
    artistSlug: "lucia-zitnayova",
    year: 2025,
    widthCm: 60,
    heightCm: 80,
    medium: "mixed",
    mediumLabel: mediumCopy.mixed,
    motif: "abstract",
    price: 1146,
    availability: "available",
    framed: false,
    image: "/works/zitnayova-maps-iii.jpg",
    description: d("Tretí list. Tmavší pigment, hustejšia kresba.", "The third sheet. Darker pigment, denser drawing."),
  },
  {
    slug: "zitnayova-craquelure",
    title: "Craquelure VI.",
    artistSlug: "lucia-zitnayova",
    year: 2024,
    widthCm: 60,
    heightCm: 80,
    medium: "mixed",
    mediumLabel: mediumCopy.mixed,
    motif: "abstract",
    price: 1146,
    availability: "available",
    framed: false,
    image: "/works/zitnayova-craquelure.jpg",
    rentable: true,
    description: d(
      "Povrch ako starnutie. Praskliny nie sú chyba, sú záznam.",
      "Surface as ageing. The cracks are not a fault — they are a record.",
    ),
  },
  {
    slug: "jetela-olive",
    title: "The Imaginery in the Olive Grove",
    artistSlug: "tomas-jetela",
    year: 2024,
    widthCm: 170,
    heightCm: 100,
    medium: "oil",
    mediumLabel: mediumCopy.oil,
    motif: "landscape",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/jetela-olive.jpg",
    featured: true,
    rentable: true,
    description: d(
      "Olivový háj, ktorý existuje len v maľbe. Južné svetlo, striebristé lístie, dlhé tiene.",
      "An olive grove that exists only in the painting. Southern light, silver foliage, long shadows.",
    ),
  },
  {
    slug: "koysova-lemon",
    title: "Pictura Vitalis in Lemon Yellow",
    artistSlug: "patricia-koysova",
    year: 2025,
    widthCm: 105,
    heightCm: 90,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "abstract",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/koysova-lemon.jpg",
    featured: true,
    rentable: true,
    description: d(
      "Žltá ako životný systém. Organické znaky a tenké inkoustové žily.",
      "Yellow as a living system. Organic marks and thin ink veins.",
    ),
  },
  {
    slug: "koysova-connected",
    title: "Everything is connected #2",
    artistSlug: "patricia-koysova",
    year: 2025,
    widthCm: 105,
    heightCm: 90,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "abstract",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/koysova-connected.jpg",
    rentable: true,
    description: d(
      "Sieť vzťahov na bledom podklade. Nič nestojí osamote.",
      "A network of relations on a pale ground. Nothing stands alone.",
    ),
  },
  {
    slug: "okolicsanyiova-ghost",
    title: "Ghost Thing III.",
    artistSlug: "natalia-okolicsanyiova",
    year: 2025,
    widthCm: 53,
    heightCm: 43,
    medium: "oil",
    mediumLabel: mediumCopy.oil,
    motif: "still-life",
    price: 550,
    availability: "available",
    framed: false,
    image: "/works/okolicsanyiova-ghost.jpg",
    description: d(
      "Objekt na stole, ktorý ešte nie je vecou. Mliečna glazúra, tichý nepokoj.",
      "An object on a table that is not yet a thing. Milky glaze, a quiet unease.",
    ),
  },
  {
    slug: "halas-shadow",
    title: "Prekročiť svoj vlastný tieň",
    artistSlug: "gabriela-halas",
    year: 2025,
    widthCm: 105,
    heightCm: 159,
    medium: "mixed",
    mediumLabel: mediumCopy.mixed,
    motif: "people",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/halas-shadow.jpg",
    featured: true,
    exhibitionSlug: "trigger",
    description: d(
      "Dlhý tieň ako úloha. Vertikála, ktorú treba prejsť, nie obísť.",
      "A long shadow as a task. A vertical to be crossed, not walked around.",
    ),
  },
  {
    slug: "halas-think",
    title: "Cítiť, myslieť, poznať",
    artistSlug: "gabriela-halas",
    year: 2025,
    widthCm: 160,
    heightCm: 140,
    medium: "mixed",
    mediumLabel: mediumCopy.mixed,
    motif: "abstract",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/halas-think.jpg",
    rentable: true,
    exhibitionSlug: "trigger",
    description: d(
      "Tri polia farby ako tri spôsoby, ako byť v diele prítomný.",
      "Three fields of colour as three ways of being present in the work.",
    ),
  },
  {
    slug: "satkova-6",
    title: "Gvaš na šepsovanej doske 6",
    artistSlug: "ivana-satekova",
    year: 2024,
    widthCm: 24,
    heightCm: 18,
    medium: "gouache",
    mediumLabel: mediumCopy.gouache,
    motif: "people",
    price: 825,
    availability: "available",
    framed: false,
    image: "/works/satkova-figure.jpg",
    description: d(
      "Malá figurálna scéna. Presná kresba, tichý humor, doska ako javisko.",
      "A small figurative scene. Precise drawing, quiet humour, the board as a stage.",
    ),
  },
  {
    slug: "satkova-4",
    title: "Gvaš na šepsovanej doske 4",
    artistSlug: "ivana-satekova",
    year: 2024,
    widthCm: 25,
    heightCm: 30,
    medium: "gouache",
    mediumLabel: mediumCopy.gouache,
    motif: "people",
    price: 1060,
    availability: "available",
    framed: false,
    image: "/works/satkova-figure-4.jpg",
    description: d("Pokračovanie cyklu gvašov. Intímny formát na stenu pracovne.", "Continuation of the gouache cycle. An intimate format for a study wall."),
  },
  {
    slug: "satkova-2",
    title: "Gvaš na šepsovanej doske 2",
    artistSlug: "ivana-satekova",
    year: 2024,
    widthCm: 24,
    heightCm: 30,
    medium: "gouache",
    mediumLabel: mediumCopy.gouache,
    motif: "people",
    price: 1060,
    availability: "available",
    framed: false,
    image: "/works/satkova-figure-2.jpg",
    description: d("Druhá doska cyklu. Figúra v sploštenom interiéri.", "The second board of the cycle. A figure in a flattened interior."),
  },
  {
    slug: "satekova-ceramic",
    title: "Ručne maľovaná keramika",
    artistSlug: "ivana-satekova",
    year: 2023,
    widthCm: 33,
    heightCm: 16,
    medium: "ceramic",
    mediumLabel: mediumCopy.ceramic,
    motif: "still-life",
    price: 420,
    availability: "available",
    framed: false,
    image: "/works/satekova-ceramic.jpg",
    description: d(
      "Organická nádoba, matná glazúra, kresba čiernym ťahom. Objekt na stôl aj do vitríny.",
      "An organic vessel, matte glaze, a black drawn mark. An object for a table or a vitrine.",
    ),
  },
  {
    slug: "hrehova-future",
    title: "FUTURE IS FEMALE",
    artistSlug: "alexandra-hrehova",
    year: 2023,
    widthCm: 40,
    heightCm: 40,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "people",
    price: 245,
    availability: "sold",
    framed: false,
    image: "/works/hrehova-future.jpg",
    description: d("Malý formát, veľká veta. Dielo je predané.", "A small format, a large sentence. Sold."),
  },
  {
    slug: "hrehova-drying",
    title: "Drying my mask",
    artistSlug: "alexandra-hrehova",
    year: 2023,
    widthCm: 40,
    heightCm: 30,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "people",
    price: 135,
    availability: "sold",
    framed: false,
    image: "/works/hrehova-drying.jpg",
    description: d("Maska na šnúre v prázdnej izbe. Predané.", "A mask on a line in a bare room. Sold."),
  },
  {
    slug: "hrehova-vulgar",
    title: "Beautiful violently vulgar",
    artistSlug: "alexandra-hrehova",
    year: 2025,
    widthCm: 180,
    heightCm: 130,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "people",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/hrehova-vulgar.jpg",
    rentable: true,
    exhibitionSlug: "trigger",
    description: d(
      "Veľký formát, v ktorom krása a vulgarita nie sú protiklad. Gestická maľba na hranici figúry.",
      "A large format where beauty and vulgarity are not opposites. Gestural painting on the edge of figure.",
    ),
  },
  {
    slug: "hrehova-she",
    title: "SHE",
    artistSlug: "alexandra-hrehova",
    year: 2023,
    widthCm: 50,
    heightCm: 40,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "people",
    price: 335,
    availability: "sold",
    framed: false,
    image: "/works/hrehova-she.jpg",
    description: d("Profil. Jedno slovo stačí. Predané.", "A profile. One word is enough. Sold."),
  },
  {
    slug: "hrehova-crown",
    title: "The Crown is on Fire",
    artistSlug: "alexandra-hrehova",
    year: 2025,
    widthCm: 90,
    heightCm: 70,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "people",
    price: 780,
    availability: "available",
    framed: false,
    image: "/works/hrehova-crown.jpg",
    featured: true,
    exhibitionSlug: "trigger",
    description: d(
      "Koruna z tŕnia a kvetov. Impasto, oxidová červená, čierň a krém.",
      "A crown of thorns and flowers. Impasto, oxide red, black and cream.",
    ),
  },
  {
    slug: "hrehova-wound",
    title: "I am a wound and a scythe",
    artistSlug: "alexandra-hrehova",
    year: 2025,
    widthCm: 100,
    heightCm: 70,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "people",
    price: 725,
    availability: "available",
    framed: false,
    image: "/works/hrehova-wound.jpg",
    description: d(
      "Báseň preložená do pigmentu. Rez a liečenie v jednom poli.",
      "A poem translated into pigment. Cut and healing in one field.",
    ),
  },
  {
    slug: "hrehova-bonfire",
    title: "Pink Bonfire",
    artistSlug: "alexandra-hrehova",
    year: 2024,
    widthCm: 70,
    heightCm: 50,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "abstract",
    price: 390,
    availability: "available",
    framed: false,
    image: "/works/hrehova-bonfire.jpg",
    description: d("Ružový oheň na tmavej zemi. Energia, nie ilustrácia.", "A pink fire on dark ground. Energy, not illustration."),
  },
  {
    slug: "hrehova-loose",
    title: "Loose Free",
    artistSlug: "alexandra-hrehova",
    year: 2025,
    widthCm: 100,
    heightCm: 100,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "people",
    price: 950,
    availability: "available",
    framed: false,
    image: "/works/hrehova-loose.jpg",
    featured: true,
    rentable: true,
    description: d(
      "Štvorec, v ktorom sa figúra rozpúšťa do ružovej a čiernej búrky.",
      "A square in which the figure dissolves into a pink and black storm.",
    ),
  },
  {
    slug: "sekerasova-mask",
    title: "Mascara de cristal filter",
    artistSlug: "lubomira-sekerasova",
    year: 2024,
    widthCm: 29.7,
    heightCm: 42,
    medium: "mixed",
    mediumLabel: mediumCopy.mixed,
    motif: "people",
    price: 590,
    availability: "available",
    framed: false,
    image: "/works/sekerasova-mask.jpg",
    description: d(
      "Sklenená maska, filter, ktorý nezakrýva, ale zosilňuje. Temnota aj poetické ticho.",
      "A glass mask — a filter that does not hide, it amplifies. Darkness and poetic hush.",
    ),
  },
  {
    slug: "sekerasova-destroy",
    title: "Destroy",
    artistSlug: "lubomira-sekerasova",
    year: 2024,
    widthCm: 38,
    heightCm: 28,
    medium: "mixed",
    mediumLabel: mediumCopy.mixed,
    motif: "people",
    price: 580,
    availability: "available",
    framed: false,
    image: "/works/sekerasova-destroy.jpg",
    description: d("Malý formát s tvrdým názvom. Intimita, nie výkrik.", "A small format with a hard title. Intimacy, not a shout."),
  },
  {
    slug: "sekerasova-ok",
    title: "OK mask",
    artistSlug: "lubomira-sekerasova",
    year: 2024,
    widthCm: 38,
    heightCm: 28,
    medium: "mixed",
    mediumLabel: mediumCopy.mixed,
    motif: "people",
    price: 580,
    availability: "available",
    framed: false,
    image: "/works/sekerasova-ok.jpg",
    description: d("Maska, ktorá hovorí, že je to v poriadku. Možno je.", "A mask that says it is fine. Perhaps it is."),
  },
  {
    slug: "lukac-l",
    title: "L",
    artistSlug: "martin-lukac",
    year: 2024,
    widthCm: 105.5,
    heightCm: 86,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "abstract",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/lukac-l.jpg",
    featured: true,
    description: d(
      "Písmeno ako postava. Plochá farba, ostro rezané plochy, pamäť komiksu bez citácie.",
      "A letter as a character. Flat colour, sharply cut planes, the memory of comics without quotation.",
    ),
  },
  {
    slug: "bielik-pleso",
    title: "Zelené pleso",
    artistSlug: "robert-bielik",
    year: 2023,
    widthCm: 70,
    heightCm: 80,
    medium: "oil",
    mediumLabel: mediumCopy.oil,
    motif: "landscape",
    price: null,
    availability: "available",
    framed: false,
    image: "/works/bielik-pleso.jpg",
    rentable: true,
    description: d(
      "Vysokohorská voda, smrek, hmla. Krajina, ktorú poznáte, kým ju uvidíte.",
      "High-mountain water, spruce, mist. A landscape you know before you see it.",
    ),
  },
  {
    slug: "dzuppova-cabin",
    title: "Plavčícka unimobunka na Lúči",
    artistSlug: "jarmila-sabova-dzuppova",
    year: 2022,
    widthCm: 29.7,
    heightCm: 21,
    medium: "graphics",
    mediumLabel: { sk: "kresba, rámované", en: "drawing, framed" },
    motif: "landscape",
    price: 289,
    availability: "available",
    framed: true,
    image: "/works/dzuppova-cabin.jpg",
    description: d(
      "Letná unimobunka pri vode. Papier, inkoust, slovenské leto bez nostalgie navyše.",
      "A summer cabin by the water. Paper, ink, a Slovak summer without extra nostalgia.",
    ),
  },
  {
    slug: "fajcikova-rabbit",
    title: "Follow the White Rabbit",
    artistSlug: "eva-fajcikova",
    year: 2024,
    widthCm: 30,
    heightCm: 30,
    medium: "acrylic",
    mediumLabel: mediumCopy.acrylic,
    motif: "animals",
    price: 320,
    availability: "available",
    framed: false,
    image: "/works/fajcikova-rabbit.jpg",
    description: d(
      "Biely králik na čistine. Malý formát, ktorý sa nechce vysvetľovať.",
      "A white rabbit in a clearing. A small format that refuses to explain itself.",
    ),
  },
];

export const exhibitions: Exhibition[] = [
  {
    slug: "utisenie",
    title: { sk: "Utíšenie", en: "Quietening" },
    artists: ["lucia-olenova"],
    curator: "Zuzana Danková",
    start: "2026-07-31",
    end: "2026-08-30",
    status: "current",
    image: "/images/exhibition.jpg",
    venue: {
      sk: "DOT. Contemporary / Jurkovičova tepláreň",
      en: "DOT. Contemporary / Jurkovič Heating Plant",
    },
    excerpt: d(
      "Lucia Oleňová skúma prírodné štruktúry nie ako motív, ale ako priestor neustálej premeny.",
      "Lucia Oleňová studies natural structures not as motif but as a space of constant change.",
    ),
    body: d(
      "Maliarsky jazyk Oleňovej vyrastá z intenzívneho pozorovania krajiny, práce v plenéri a dlhodobého dialógu s konkrétnymi miestami. Krajina sa v jej dielach nikdy nestáva iba predmetom zobrazenia. Je živým organizmom, v ktorom sa vrstvia procesy rastu, rozpadu, obnovy a vzájomných vzťahov. Vernisáž 30. 7. 2026 o 18.00.",
      "Oleňová’s painterly language grows from intense observation, plein-air work and a long dialogue with specific places. Landscape in these works is never merely a subject. It is a living organism of growth, decay, renewal and relation. Opening 30 July 2026, 18:00.",
    ),
  },
  {
    slug: "trigger",
    title: { sk: "Trigger", en: "Trigger" },
    artists: ["alexandra-hrehova", "gabriela-halas"],
    curator: "Miroslava Urbanová",
    start: "2026-06-12",
    end: "2026-07-26",
    status: "past",
    image: "/works/hrehova-crown.jpg",
    venue: {
      sk: "DOT. Contemporary / Jurkovičova tepláreň",
      en: "DOT. Contemporary / Jurkovič Heating Plant",
    },
    excerpt: d(
      "Spoločná výstava Alexandry Hrehovej a Gabriely Halás. Telo, jazyk, spúšť.",
      "A joint exhibition of Alexandra Hrehová and Gabriela Halás. Body, language, trigger.",
    ),
    body: d(
      "Dve autorky v jednom priestore. Gestická maľba a konceptuálna vertikála. Komentovaná prehliadka s autorkami a kurátorkou.",
      "Two authors in one room. Gestural painting and a conceptual vertical. A guided tour with the artists and curator.",
    ),
  },
  {
    slug: "podhorsky",
    title: { sk: "Rastislav Podhorský", en: "Rastislav Podhorský" },
    artists: ["rastislav-podhorsky"],
    curator: "Zuzana Danková",
    start: "2026-05-08",
    end: "2026-06-08",
    status: "past",
    image: "/images/hero.jpg",
    venue: {
      sk: "DOT. Contemporary / Jurkovičova tepláreň",
      en: "DOT. Contemporary / Jurkovič Heating Plant",
    },
    excerpt: d("Sústredená maľba v novej sále Jurkovičovej teplárne.", "Concentrated painting in the new hall of the Jurkovič Heating Plant."),
    body: d(
      "Samostatná výstava v rámci jarného programu. Brunch s umelcom v čase Bratislava Gallery Weekend.",
      "A solo exhibition in the spring programme. Artist brunch during Bratislava Gallery Weekend.",
    ),
  },
  {
    slug: "moshpit",
    title: { sk: "Inside the Moshpit", en: "Inside the Moshpit" },
    artists: ["martin-lukac"],
    curator: "Zuzana Danková",
    start: "2025-11-14",
    end: "2025-12-20",
    status: "past",
    image: "/works/lukac-l.jpg",
    venue: {
      sk: "DOT. Contemporary",
      en: "DOT. Contemporary",
    },
    excerpt: d("Hluk, dav a maľba, ktorá ostáva tichá až kým k nej nepristúpite.", "Noise, crowd, and a painting that stays quiet until you step in."),
    body: d(
      "Archívna výstava z programu galérie. Maľba ako telo v dave.",
      "An archival exhibition from the gallery programme. Painting as a body in the crowd.",
    ),
  },
];

export const events: EventItem[] = [
  {
    slug: "brunch-martin-lukac",
    title: { sk: "Brunch s umelcom / Martin Lukáč", en: "Brunch with the artist / Martin Lukáč" },
    date: "2026-08-29",
    time: "11:00",
    kind: "brunch",
    venue: { sk: "DOT. espresso, Jurkovičova tepláreň", en: "DOT. espresso, Jurkovič Heating Plant" },
    priceFrom: 12,
    priceTo: 20,
    image: "/works/lukac-l.jpg",
    ticketable: true,
    excerpt: d(
      "Pravidelný formát: káva, neformálna prezentácia a diskusia o súčasnom slovenskom umení.",
      "A regular format: coffee, an informal presentation and a conversation about contemporary Slovak art.",
    ),
    body: d(
      "Brunchom vás sprevádza Zuzana Danková. Neformálnou prezentáciou spojenou s diskusiou prinášame všetko, čo o súčasnom umení potrebujete vedieť. Realizované s finančnou podporou Bratislavského samosprávneho kraja.",
      "Hosted by Zuzana Danková. An informal presentation and discussion covering what you need to know about contemporary art. Supported by the Bratislava Self-Governing Region.",
    ),
  },
  {
    slug: "tour-trigger",
    title: { sk: "Komentovaná prehliadka / Trigger", en: "Guided tour / Trigger" },
    date: "2026-07-22",
    time: "18:00",
    kind: "tour",
    venue: { sk: "DOT. Contemporary", en: "DOT. Contemporary" },
    image: "/works/halas-shadow.jpg",
    excerpt: d(
      "S autorkami Alexandrou Hrehovou, Gabrielou Halás a kurátorkou Miroslavou Urbanovou.",
      "With artists Alexandra Hrehová, Gabriela Halás and curator Miroslava Urbanová.",
    ),
    body: d(
      "Komentovaná prehliadka výstavy Trigger. Vstup voľný, rezervácia odporúčaná.",
      "A guided walk through Trigger. Free entry, reservation recommended.",
    ),
  },
  {
    slug: "brunch-podhorsky",
    title: { sk: "Brunch s umelcom / Rastislav Podhorský", en: "Brunch with the artist / Rastislav Podhorský" },
    date: "2026-06-06",
    time: "11:00",
    kind: "brunch",
    venue: { sk: "DOT. Contemporary", en: "DOT. Contemporary" },
    priceFrom: 12,
    priceTo: 20,
    image: "/images/hero.jpg",
    excerpt: d("V rámci Bratislava Gallery Weekend.", "Part of Bratislava Gallery Weekend."),
    body: d(
      "Brunch pri dielach, ktoré ste mohli vidieť v sále Jurkovičovej teplárne.",
      "Brunch beside the works on view in the Jurkovič Heating Plant hall.",
    ),
  },
  {
    slug: "arttalk-kolektivnost",
    title: {
      sk: "Arttalk / O nových formách kolektívnosti",
      en: "Arttalk / New forms of collectivity",
    },
    date: "2026-06-07",
    time: "18:00",
    kind: "talk",
    venue: { sk: "DOT. Contemporary", en: "DOT. Contemporary" },
    image: "/images/exhibition.jpg",
    excerpt: d(
      "Hostia: Adam Balogh, Elena Špirengerová, Veronika Majerčíková, Fanny Elisabeth Pekarčíková.",
      "Guests: Adam Balogh, Elena Špirengerová, Veronika Majerčíková, Fanny Elisabeth Pekarčíková.",
    ),
    body: d(
      "Prednáška z cyklu Arttalk v rámci Gallery Weekend Bratislava. O kolektívnosti v čase polykrízy.",
      "A lecture from the Arttalk series during Gallery Weekend Bratislava. On collectivity in a time of polycrisis.",
    ),
  },
];

export const rentalPlans: RentalPlan[] = [
  {
    id: "basic",
    name: { sk: "Basic", en: "Basic" },
    priceMonth: 90,
    works: { sk: "1 dielo", en: "1 work" },
    points: [
      d("Kurátorský výber pre vaše priestory", "Curatorial selection for your rooms"),
      d("Popisky k dielam", "Wall labels for each work"),
      d("Inštalácia a preprava 80 € bez DPH", "Install & transport €80 excl. VAT"),
    ],
  },
  {
    id: "standard",
    name: { sk: "Standard", en: "Standard" },
    priceMonth: 240,
    works: { sk: "1–3 diela", en: "1–3 works" },
    points: [
      d("Kurátorský výber a zľavy na nákup", "Curatorial selection and purchase discounts"),
      d("Popisky, inštalácia, preprava", "Labels, install, transport"),
      d("Pozvánky na podujatia DOT.", "Invitations to DOT. events"),
    ],
  },
  {
    id: "premium",
    name: { sk: "Premium", en: "Premium" },
    priceMonth: 630,
    works: { sk: "4–9 diel", en: "4–9 works" },
    points: [
      d("Obmena diel raz ročne", "Rotation once a year"),
      d("Zľavy na diela z kolekcie", "Discounts on collection works"),
      d("Prioritný kurátorský servis", "Priority curatorial service"),
    ],
  },
];

export const team = [
  {
    name: "Zuzana Danková",
    role: { sk: "riaditeľka galérie, kurátorka", en: "gallery director, curator" },
    bio: d(
      "Štúdium estetiky na FiF UK (2014). Galériu DOT. založila v roku 2015. Tvorí výstavný program a na súčasné umenie sa díva nielen očami, ale aj rozumom a srdcom.",
      "Aesthetics at Comenius University (2014). Founded DOT. in 2015. She shapes the exhibition programme and looks at contemporary art with eyes, mind and heart.",
    ),
  },
  {
    name: "Gabriela Grossmannová",
    role: { sk: "galerista, asistentka riaditeľky", en: "gallerist, director’s assistant" },
    bio: d(
      "Estetika na FiF UK. V DOT. takmer od založenia, s prestávkou v Galérii Mladých.",
      "Aesthetics at Comenius University. At DOT. almost from the beginning, with a period at Galéria Mladých.",
    ),
  },
  {
    name: "Sandra Ružić",
    role: { sk: "galerista", en: "gallerist" },
    bio: d(
      "Maľba v Novom Sade, magisterské štúdium na VŠVU (2020, Cena rektorky), stáž na Kráľovskej akadémii v Haagu.",
      "Painting in Novi Sad, MA at the Academy of Fine Arts Bratislava (2020, Rector’s Prize), residency at the Royal Academy of Art, The Hague.",
    ),
  },
];

export const catalogs = [
  { title: "Kristína Mésároš — portfólio", year: 2024 },
  { title: "Jarmila Sabová Džuppová — portfólio", year: 2024 },
  { title: "Ivana Šáteková — Obásňovánka", year: 2023 },
  { title: "Robert Bielik — portfólio", year: 2023 },
  { title: "Martin Lukáč — portfólio", year: 2024 },
  { title: "Alexandra Hrehová & Gabriela Halás / Trigger", year: 2026 },
  { title: "Rastislav Podhorský / Opening", year: 2026 },
  { title: "Lucia Oleňová / Utíšenie", year: 2026 },
];

export function loc(value: Localized, lang: Lang) {
  return value[lang];
}

function prefixPublicImages<T extends { image: string }>(items: T[]) {
  for (const item of items) {
    item.image = assetUrl(item.image);
  }
}

prefixPublicImages(works);
prefixPublicImages(exhibitions);
prefixPublicImages(events);

export function getArtist(slug: string) {
  return artists.find((a) => a.slug === slug);
}

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}

export function worksByArtist(slug: string) {
  return works.filter((w) => w.artistSlug === slug);
}

export function getExhibition(slug: string) {
  return exhibitions.find((e) => e.slug === slug);
}

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

export function relatedWorks(work: Work, limit = 3) {
  return works
    .filter((w) => w.slug !== work.slug && (w.artistSlug === work.artistSlug || w.motif === work.motif))
    .slice(0, limit);
}

export function featuredWorks() {
  return works.filter((w) => w.featured);
}

export function rentableWorks() {
  return works.filter((w) => w.rentable && w.availability === "available");
}

export function currentExhibition() {
  return exhibitions.find((e) => e.status === "current");
}

export function upcomingEvents() {
  return events.filter((e) => e.date >= "2026-08-21");
}
