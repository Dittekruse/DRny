
// ======================================================
// DR LYD – KATEGORIER
// ======================================================

export const lydCategories = [
  { name: "Nyheder", icon: "globe" },
  { name: "Kultur", icon: "theater" },
  { name: "Musik", icon: "music" },
  { name: "Sport", icon: "sport" },
  { name: "Krimi", icon: "search" },
  { name: "Historie", icon: "history" },
  { name: "Kærlighed og sex", icon: "heart" },
  { name: "Dokumentar", icon: "film" },
  { name: "Livsstil", icon: "lamp" },
  { name: "Tro og eksistens", icon: "candle" },
  { name: "Underholdning", icon: "star" },
  { name: "Sundhed", icon: "health" },
  { name: "Videnskab og tech", icon: "science" }
];

// ======================================================
// DR LYD – RADIOKANALER
// ======================================================

export const radioChannels = [
  { name: "P1", image: "/images/p1.svg" },
  { name: "P2", image: "/images/p2.svg" },
  { name: "P3", image: "/images/p3.svg" },
  { name: "P4", image: "/images/p4.svg" },
  { name: "P5", image: "/images/p5.svg" },
  { name: "P6 Beat", image: "/images/p6.svg" },
  { name: "P8 Jazz", image: "/images/p8.svg" }
];

// ======================================================
// DR LYD – PODCASTS
// ======================================================

const podcasts = [
  {
    title: "Genstart",
    category: "Nyheder",
    image: "/images/genstart.png",
    url: "https://www.dr.dk/lyd/special-radio/genstart-2642056922000"
  },
  {
    title: "Sara & Monopolet – podcast",
    url: "https://www.dr.dk/lyd/p4/sara-og-monopolet-podcast-1090358387000",
    category: "Underholdning",
    image: "/images/sara-og-monopolet.png"
  },
  {
    title: "Stjerner og striber",
    url: "https://www.dr.dk/lyd/p1/stjerner-og-striber-2654211769000",
    category: "Nyheder",
    image: "/images/stjerner-og-striber.png",
    topic: "usa",
    tags: ["Politik", "Udland", "Nyheder"]
  },
  {
    title: "Damerne først",
    url: "https://www.dr.dk/lyd/p1/damerne-foerst-5117612995000",
    category: "Kultur",
    image: "/images/damerne-foerst.png"
  },
  {
    title: "Tyran | Wilhelm II",
    category: "Dokumentar",
    image: "/images/tyran.png",
    tags: ["Historie", "Dokumentar"],
    url: "https://www.dr.dk/lyd/p3/tyran-wilhelm-ii-6641436094718"
  },
  {
    title: "Dobbeltliv",
    url: "https://www.dr.dk/lyd/special-radio/dobbeltliv-6005155958000",
    category: "Livsstil",
    image: "/images/dobbeltliv.png"
  },
  {
    title: "Hvem er Saveus?",
    category: "Musik",
    image: "/images/saveus.png"
  },
  {
    title: "Under radaren",
    category: "Dokumentar",
    image: "/images/mysteriet-om-adam.png"
  },
  {
    title: "Djævlen i detaljen",
    url: "https://www.dr.dk/lyd/special-radio/djaevlen-i-detaljen-1865892085000",
    category: "Dokumentar",
    image: "/images/djaevlen-i-detaljen.png",
    tags: ["Krimi", "Dokumentar"]
  },
  {
    title: "Fængsel",
    url: "https://www.dr.dk/lyd/special-radio/faengsel-3596032042000",
    category: "Krimi",
    image: "/images/faengsel.png"
  },
  {
    title: "Verden ifølge Gram",
    url: "https://www.dr.dk/lyd/p1/verden-ifoelge-gram-760451466000",
    category: "Nyheder",
    image: "/images/verden-ifoelge-gram.png",
    tags: ["Udland", "Politik", "Nyheder"]
  },
  {
    title: "Med al respekt",
    category: "Underholdning",
    image: "/images/med-al-respekt.png"
  },
  {
    title: "P6 Elsker",
    category: "Musik",
    image: "/images/p6.svg",
    url: "https://www.dr.dk/lyd/p6beat/p6-elsker-1091330305000"
  },
{
  "title": "Hotel Romantik – Jagt, magt og hemmeligheder",
  "category": "Underholdning",
  "url": "https://www.dr.dk/lyd/special-radio/hotel-romantik-podcasten/hotel-romantik-podcasten-2026/jagt-magt-og-hemmeligheder-16122696502",
  "image": "/images/dr-lyd.png",
  "tags": [
    "Underholdning"
  ]
},
{
  "title": "Det sidste måltid",
  "category": "Kultur",
  "url": "https://www.dr.dk/lyd/special-radio/det-sidste-maaltid-5776436391000",
  "image": "/images/dr-lyd.png",
  "tags": [
    "Kultur"
  ]
},
{
  "title": "Magten",
  "category": "Nyheder",
  "url": "https://www.dr.dk/lyd/p1/magten-1644264430000",
  "image": "/images/dr-lyd.png",
  "tags": [
    "Nyheder"
  ]
},
{
  "title": "Tiden",
  "category": "Nyheder",
  "url": "https://www.dr.dk/lyd/special-radio/tiden-3364647813000",
  "image": "/images/dr-lyd.png",
  "tags": [
    "Nyheder"
  ]
}
];

export const lydData = podcasts.map((item, index) => ({
  id: 201 + index,
  section: "Lyd",
  type: "DR LYD",
  description: ["En aktuel historie fortalt i dybden med journalistiske interviews og baggrund.", "Sara og et panel diskuterer lytternes personlige dilemmaer.", "Amerikansk politik, samfund og kultur sat i perspektiv.", "Samtaler om kultur og samfund med kvindelige perspektiver.", "Historisk fortælling om den tyske kejser Wilhelm II og hans magt.", "Fortællinger om mennesker, hemmeligheder og forskellige sider af deres liv.", "Et musikalsk portræt af kunstneren Saveus.", "En dokumentarisk undersøgelse af mysteriet om Adam.", "Journalistiske fortællinger om kriminalsager og deres detaljer.", "Fortællinger om kriminalitet og livet bag fængslets mure.", "International politik og udviklingen i verden forklaret og diskuteret.", "Samtaler og underholdning om aktuelle emner.", "Musikformidling med fokus på kunstnere og musik fra P6 Beat.", "Samtale om jagt, magt og hemmeligheder i Hotel Romantik.", "Samtaler om livet og døden med et sidste måltid som ramme.", "Dansk politik og politisk magt.", "Aktuelle nyhedshistorier og deres betydning."][index],
  topic: item.topic || item.category.toLowerCase(),
  tags: item.tags || [item.category],
  rank: index < 12 ? index + 1 : null,
  ...item
}));
