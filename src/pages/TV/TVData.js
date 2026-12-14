
// ======================================================
// DRTV – KANALER
// ======================================================

export const tvChannels = [
  { name: "Gensyn", image: "/images/gensyn.png" },
  { name: "DR1", image: "/images/dr1.svg" },
  { name: "DR2", image: "/images/dr2.svg" },
  { name: "P3", image: "/images/p3.svg" },
  { name: "Minisjang", image: "/images/minisjang.png" },
  { name: "Ramasjang", image: "/images/ramasjang.svg" },
  { name: "Ultra", image: "/images/ultra.svg" },
];

// ======================================================
// DRTV – KATEGORIER
// ======================================================

export const tvCategories = [
  { name: "Dokumentar", image: "/images/dokumentar.png" },
  { name: "Serier", image: "/images/serier.png" },
  { name: "Film", image: "/images/film.png" },
  { name: "Nyheder", image: "/images/nyheder.png" },
  { name: "Jul", image: "/images/jul.png" },
  { name: "Livsstil", image: "/images/livsstil.png" },
  { name: "Krimi", image: "/images/krimi.png" },
  { name: "Sport", image: "/images/sport.png" },
  { name: "Kultur", image: "/images/kultur.png" },
  { name: "Underholdning og satire", image: "/images/underholdning.png" },
  { name: "Natur", image: "/images/natur.png" },
  { name: "Historie", image: "/images/historie.png" },
  { name: "A-Å", image: "/images/a-aa.png" },
  { name: "Synstolkning", image: "/images/synstolkning.png" },
  { name: "Tegnsprogstolkning", image: "/images/tegnsprogstolkning.png" },
];

// ======================================================
// DRTV – PROGRAMMER
// ======================================================

export const tvData = [
  {
    id: 101,
    title: "Den Store Julefortælling",
    category: "Serier",
    description: "Fiktionsserie | 1 sæson",
    image: "/images/den-store-julefortaelling.png",
    type: "DRTV",
    section: "TV",
    topic: "jul",
    tags: ["Jul", "Film og serier", "Kultur"],
    group: "popular"
  },
  {
    id: 102,
    title: "De Næste",
    category: "Dokumentar",
    description: "Dokumentar | 1 sæson",
    image: "/images/de-naeste.png",
    type: "DRTV",
    section: "TV",
    topic: "samfund",
    tags: ["Dokumentar", "Samfund"],
    group: "popular"
  },
  {
    id: 103,
    title: "The Assassin",
    category: "Serier",
    description: "Fiktionsserie | Sæson 2",
    image: "/images/the-assassin.png",
    type: "DRTV",
    section: "TV",
    topic: "krimi",
    tags: ["Krimi", "Film og serier"],
    group: "new"
  },
  {
    id: 104,
    title: "Dragehjerter – dating i nye roller",
    category: "Livsstil",
    description: "Livsstil | 1 sæson",
    image: "/images/dragehjerter.png",
    type: "DRTV",
    section: "TV",
    topic: "relationer",
    tags: ["Livsstil", "Kærlighed og sex"],
    group: "new"
  },
  {
    id: 105,
    title: "Krigens døgn",
    category: "Nyheder",
    description: "Nyheder",
    image: "/images/krigens-doegn.png",
    type: "DRTV",
    section: "TV",
    topic: "ukraine",
    tags: ["Udland", "Politik", "Nyheder"],
    group: "news"
  },
  {
    id: 106,
    title: "Horisont",
    category: "Nyheder",
    description: "Nyheder og perspektiver fra verden",
    image: "/images/horisont.png",
    type: "DRTV",
    section: "TV",
    topic: "udland",
    tags: ["Udland", "Politik", "Dokumentar"],
    group: "news"
  },
  {
    id: 107,
    title: "Underdogs",
    category: "Dokumentar",
    description: "Dokumentar | 1 sæson",
    image: "/images/underdogs.png",
    type: "DRTV",
    section: "TV",
    topic: "natur",
    tags: ["Natur", "Dokumentar"],
    group: "recent"
  },
  {
    id: 108,
    title: "Den Store Julefortælling: Ravnøglen",
    category: "Serier",
    description: "Sæson 1 | Episode 12 | 26 min.",
    image: "/images/ravnoeglen.png",
    type: "DRTV",
    section: "TV",
    topic: "jul",
    tags: ["Jul", "Film og serier"],
    group: "recent"
  }
];

tvData.push({
  "id": 109,
  "title": "TVA",
  "category": "Nyheder",
  "description": "Nyhedsudsendelse",
  "image": "/images/drtv.svg",
  "type": "DRTV",
  "section": "TV",
  "topic": "nyheder",
  "tags": [
    "Nyheder",
    "Politik",
    "Udland"
  ],
  "group": "news",
  "url": "https://www.dr.dk/drtv/episode/tva-xm0de"
});
