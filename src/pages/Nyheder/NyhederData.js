
// ======================================================
// DR NYHEDER – SEKTIONER
// ======================================================

export const nyhederCategories = [
  { name: "Indland", image: "/images/indland.png" },
  { name: "Udland", image: "/images/udland.png" },
  { name: "Penge", image: "/images/penge.png" },
  { name: "Politik", image: "/images/politik.png" },
  { name: "Klima", image: "/images/klima.png" },
  { name: "DR Verificerer", image: "/images/dr-verificerer.png" },
  { name: "Regionalt", image: "/images/regionalt.png" },
  { name: "Sport", image: "/images/nyhed-sport.png" },
  { name: "Kultur", image: "/images/nyhed-kultur.png" },
  { name: "Teknologi", image: "/images/teknologi.png" },
  { name: "Vejret", image: "/images/vejret.png" },
  { name: "P3", image: "/images/p3.png" },
  { name: "Det bedste fra DR", image: "/images/det-bedste-fra-dr.png" },
  { name: "Ligetil", image: "/images/ligetil.png" }
];

// ======================================================
// DR NYHEDER – ARTIKLER
// ======================================================

export const nyhederData = [
  {
    id: 301,
    title: "Fyringer og lukninger rammer europæisk bilindustri: Er det game over for europæiske biler?",
    category: "Penge",
    description: "Europæiske bilproducenter oplever udfordringer på det kinesiske og amerikanske marked.",
    topic: "bilindustri",
    tags: ["Penge", "Udland", "Teknologi"],
    editorial: true,
    author: "Silas Bay Nielsen",
    body: ["Europæiske bilproducenter er under pres fra faldende salg i Kina og USA. Ford forventer at lukke fabrikken i Köln i 2028.", "Ifølge artiklen er flere europæiske producenter økonomisk udfordrede, og den tyske bilindustri kan komme til at se anderledes ud i fremtiden."],
    url: "https://www.dr.dk/nyheder/penge/fyringer-og-lukninger-rammer-europaeisk-bilindustri-er-det-game-over-europaeiske-biler"
  },
  {
    id: 302,
    title: "Familie til dræbt kinesisk kok ankommet til USA",
    category: "Udland",
    topic: "usa",
    tags: ["Udland", "Nyheder"],
    editorial: false,
    url: "https://www.dr.dk/nyheder/udland/familie-til-draebt-kinesisk-kok-ankommet-til-usa"
  },
  {
    id: 303,
    image: "/images/artikel-haandbold.png",
    title: "Danmarks EM-lejr ramt af sygdom",
    category: "Sport",
    topic: "haandbold",
    tags: ["Sport", "Håndbold"],
    editorial: false,
    url: "https://www.dr.dk/sporten/haandbold/em/danmarks-em-lejr-ramt-af-sygdom"
  },
  {
    id: 304,
    title: "Ministerie: Ingen meldinger om tilskadekomne danskere i Serbien",
    category: "Udland",
    topic: "serbien",
    tags: ["Udland", "Nyheder"],
    editorial: true,
    url: "https://www.dr.dk/nyheder/udland/ministerie-ingen-meldinger-om-tilskadekomne-danskere-i-serbien"
  },
  {
    id: 305,
    title: "Ukraine og Rusland støtter Trumps forslag om våbenhviler over jul og nytår",
    category: "Udland",
    description: "Ifølge Donald Trump har Vladimir Putin sagt ja til to våbenhviler.",
    body: ["Artiklen handler om Trumps forslag om våbenhviler omkring jul og nytår og om kontakten mellem de amerikanske og russiske præsidenter."],
    topic: "ukraine",
    tags: ["Udland", "Politik", "Nyheder"],
    editorial: true,
    url: "https://www.dr.dk/nyheder/udland/ukraine-og-rusland-stoetter-trumps-forslag-om-vaabenhviler-over-jul-og-nytaar"
  },
{
  "id": 306,
  "title": "Naturminister varsler nye reguleringer af dansk landbrug",
  "category": "Indland",
  "topic": "klima",
  "tags": [
    "Indland",
    "Klima",
    "Natur"
  ],
  "url": "https://www.dr.dk/nyheder/indland/naturminister-varsler-nye-reguleringer-af-dansk-landbrug",
  "editorial": false,
  "image": "/images/artikel-landbrug.png"
},
{
  "id": 307,
  "title": "Live: Putin svarer på russeres spørgsmål i årlig telefonkonference",
  "category": "Udland",
  "topic": "ukraine",
  "tags": [
    "Udland",
    "Politik"
  ],
  "url": "https://www.dr.dk/nyheder/udland/live-putin-svarer-paa-russeres-spoergsmaal-i-aarlig-telefonkonference",
  "editorial": false,
  "image": "/images/artikel-putin.png"
},
{
  "id": 308,
  "title": "Demokraterne står i et limbo trods storsejr over Trumps parti ved midtvejsvalget",
  "category": "Udland",
  "topic": "usa",
  "tags": [
    "Udland",
    "Politik"
  ],
  "url": "https://www.dr.dk/nyheder/udland/valg-i-usa/demokraterne-staar-i-et-limbo-trods-storsejr-over-trumps-parti-ved-midtvejsvalget",
  "editorial": false,
  "image": "/images/artikel-demokraterne.png"
},
{
  "id": 309,
  "title": "Analyse: År med Trump som løsgående missil",
  "category": "Udland",
  "topic": "usa",
  "tags": [
    "Udland",
    "Politik"
  ],
  "url": "https://www.dr.dk/nyheder/udland/valg-i-usa/analyse-aar-med-trump-som-loesgaaende-missil",
  "editorial": false,
  "image": "/images/artikel-trump.png"
},
{
  "id": 310,
  "title": "Produktionsselskab bag skandaleprogram: Vi er i gang med at slette råmaterialet til Alle elsker Rasmus",
  "category": "Kultur",
  "topic": "rasmus",
  "tags": [
    "Kultur"
  ],
  "url": "https://www.dr.dk/nyheder/kultur/produktionsselskab-bag-skandaleprogram-vi-er-i-gang-med-slette-raamaterialet-til-alle-elsker-rasmus",
  "editorial": false
},
{
  "id": 311,
  "title": "Alle elsker Rasmus-skandalen bliver trukket helt ind i afgørende forhandlinger på Christiansborg",
  "category": "Politik",
  "topic": "rasmus",
  "tags": [
    "Politik",
    "Kultur"
  ],
  "url": "https://www.dr.dk/nyheder/politik/alle-elsker-rasmus-skandalen-bliver-trukket-helt-ind-i-afgoerende-forhandlinger-paa-christiansborg",
  "editorial": false
},
{
  "id": 312,
  "title": "Nyheder på tegnsprog: Alle elsker Rasmus-skandalen",
  "category": "Ligetil",
  "topic": "rasmus",
  "tags": [
    "Politik",
    "Kultur"
  ],
  "url": "https://www.dr.dk/ligetil/ligetil-paa-tegnsprog/nyhedsudsendelser-paa-tegnsprog/alle-elsker-rasmus-skandalen-bliver-trukket-helt-ind-i-afgoerende-forhandlinger-paa-christiansborg",
  "editorial": false
}
].map(item => ({
  description: ({302:"Om familiens ankomst til USA efter drabet.",303:"Om sygdom i den danske EM-lejr.",304:"Om myndighedernes meldinger efter hændelsen i Serbien.",306:"Om kommende regulering af dansk landbrug.",307:"Dækning af Putins årlige spørgekonference.",308:"Om Demokraternes politiske situation efter midtvejsvalget.",309:"Analyse af Trumps politiske kurs.",310:"Om produktionsselskabets håndtering af råmaterialet.",311:"Om skandalens betydning for politiske forhandlinger.",312:"Nyhedsindslag på tegnsprog."})[item.id],
  section: "Nyheder",
  type: "Artikel",
  ...item
}));
