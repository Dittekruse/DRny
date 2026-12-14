
// ======================================================
// TIL DIG – AKTUELLE EMNER
// ======================================================

export const topics = [
  {
    id: "ukraine",
    name: "Krigen i Ukraine",
    tag: "UDLAND",
    color: "wine",
    url: "https://www.dr.dk/nyheder/udland/tema/krigen-i-ukraine"
  },
  {
    id: "usa",
    name: "USA og Trump",
    tag: "POLITIK",
    color: "red"
  },
  {
    id: "haandbold",
    name: "EM i håndbold",
    tag: "SPORT",
    color: "blue"
  },
  {
    id: "bilindustri",
    name: "Europas bilindustri",
    tag: "PENGE",
    color: "green"
  },
  {
    id: "jul",
    name: "Jul på DR",
    tag: "KULTUR",
    color: "red"
  }
];

// ======================================================
// TIL DIG – BRUGERENS INTERESSER
// ======================================================

topics.push({id:"klima",name:"Klima og landbrug",tag:"KLIMA",color:"green"},{id:"rasmus",name:"Alle elsker Rasmus",tag:"KULTUR",color:"wine"});

export const interests = [
  "Nyheder", "Politik", "Indland", "Udland",
  "Penge", "Sport", "Håndbold", "Fodbold",
  "Klima", "Natur", "Dokumentar", "Film og serier",
  "Kultur", "Historie", "Musik", "Teknologi",
  "Krimi", "Livsstil", "Underholdning",
  "Kærlighed og sex", "Jul"
];

// ======================================================
// TIL DIG – ANBEFALINGSALGORITME
// ======================================================

// Vægte er valgte prototypeparametre, ikke DR's faktiske algoritme.
const tags = item => new Set([item.category, ...(item.tags || [])].filter(Boolean));
const overlap = (a,b) => [...tags(a)].some(tag => tags(b).has(tag));
const related = (a,b) => Boolean(a.topic && a.topic === b.topic) || overlap(a,b);
export function getRecommendations(content, selectedInterests = [], savedStories = [], history = [], feedback = {}) {
  const saved = content.filter(item => savedStories.includes(item.id));
  const recent = [...new Map(history.map(entry => [entry.id, entry])).values()];
  const now = Date.now();
  const ranked = content.map(item => {
    const matches = [...tags(item)].filter(tag => selectedInterests.includes(tag));
    const savedMatches = saved.filter(other => other.id !== item.id && related(item, other));
    const activity = recent.reduce((sum, entry) => {
      const other = content.find(x => x.id === entry.id);
      if (!other || other.id === item.id || !related(item, other)) return sum;
      const days = Math.max(0, (now - (entry.timestamp || now)) / 86400000);
      return sum + 3 * Math.pow(0.5, days / 7);
    }, 0);
    const reasons = [];
    if (matches.length) reasons.push('Dine interesser: ' + matches.join(', '));
    if (savedMatches.length) reasons.push('Relateret til gemt indhold');
    if (activity > 0.1) reasons.push('Relateret til tidligere åbnet indhold');
    const signal = content.reduce((sum, other) => sum + (related(item, other) ? (feedback[other.id] || 0) * 6 : 0), 0);
    const score = matches.length * 12 + Math.min(savedMatches.length, 3) * 4 + Math.min(activity, 9) + signal + (feedback[item.id] || 0) * 25;
    return {...item, score, reason: reasons.join(' · ') || 'Forslag til at opdage nyt indhold'};
  }).sort((a,b) => b.score - a.score);
  // Reservér plads til hver tilgængelig medietype blandt de første seks.
  const chosen = ranked.slice(0, 3);
  for (const section of ['Nyheder','TV','Lyd']) {
    if (!chosen.some(item => item.section === section)) {
      const next = ranked.find(item => item.section === section);
      if (next) chosen.push({...next, reason: next.reason + ' · Variation på tværs af DR'});
    }
  }
  return [...chosen, ...ranked.filter(item => !chosen.some(x => x.id === item.id))];
}
export function getEditorialContent(content) {
  return content.filter(item => item.editorial === true);
}
export function getDifferentPerspectives(content, selectedInterests = [], savedStories = [], history = []) {
  const ranked = getRecommendations(content, selectedInterests, savedStories, history);
  const seen = new Set(history.map(entry => entry.id));
  return ranked.filter(item => !seen.has(item.id) && !savedStories.includes(item.id) && ![...tags(item)].some(tag => selectedInterests.includes(tag))).sort((a,b) => a.score - b.score);
}
