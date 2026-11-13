import type { Category, Product } from "./types";

const aliases: Record<string, string> = {
  balaster: "baluster", blaster: "baluster", balestar: "baluster",
  balustr: "baluster", "बलस्टर": "baluster", "बलास्टर": "baluster", "बैलस्टर": "baluster", "बालस्टर": "baluster",
  "रेलिंग": "railing", "रेलिंग्स": "railing", reling: "railing", railing: "railing",
  "पाइप": "pipe", "पाईप": "pipe", paip: "pipe",
  "स्टील": "steel", "इस्पात": "steel", stil: "steel",
  "स्टेनलेस": "stainless", "एसएस": "ss",
  "ग्लास": "glass", "कांच": "glass", "काँच": "glass", kanch: "glass", kaanch: "glass",
  "लकड़ी": "wooden", "लकड़ी": "wooden", "लकडी": "wooden", lakdi: "wooden", wood: "wooden",
  "पिलर": "pillar", "खंभा": "pillar", pilar: "pillar", khamba: "pillar",
  "मास्टर": "master", "गेट": "gate", "दरवाजा": "door", darwaja: "door",
  "खिड़की": "window", "खिडकी": "window", khidki: "window",
  "ग्रिल": "grill", "बालकनी": "balcony", balkoni: "balcony",
  "सीढ़ी": "staircase", "सीढी": "staircase", sidhi: "staircase", seedhi: "staircase",
  "टेबल": "table", "मेज": "table", mej: "table",
  "कुर्सी": "chair", kursi: "chair", "बेड": "bed", "पलंग": "bed", palang: "bed",
  "झूला": "swing", jhula: "swing", jhoola: "swing",
  "चेन": "chain", "चैन": "chain", "चेनें": "chain",
  "नट": "nut", "बोल्ट": "bolt", "स्क्वायर": "square", "चौकोर": "square", chaukor: "square",
  "गोल": "round", gol: "round", "रॉड": "rod", "प्लेट": "plate", "एंगल": "angle",
  "फिटिंग": "fitting", "फिटिंग्स": "fitting", "बेंड": "bend", "ब्रैकेट": "bracket",
  "हुक": "hook", "कब्जा": "hinge", kabja: "hinge", "वाल्व": "valve",
  "पीतल": "brass", pital: "brass", peetal: "brass", "तांबा": "copper", tamba: "copper",
  "एक्रिलिक": "acrylic", "सीमेंट": "cement", "जिंदल": "jindal", "इंच": "inch",
  "बॉल": "ball", "गोला": "ball", "रिंग": "ring", "कलश": "kalash",
};
function normalize(value: string) {
  return value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
}
function singular(word: string) {
  return /^[a-z]+$/.test(word) && word.length > 3 && word.endsWith("s") && !word.endsWith("ss")
    ? word.slice(0, -1) : word;
}
function tokens(value: string) {
  return normalize(value).split(/\s+/).filter(Boolean).map(singular);
}
function distance(a: string, b: string) {
  const rows = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) rows[i][0] = i;
  for (let j = 0; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
      rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
  }
  return rows[a.length][b.length];
}
export function searchCatalog(query: string, categories: Category[], products: Product[], selected = "") {
  const byId = new Map(categories.map(c => [c._id, c]));
  function lineage(id: string): Category[] {
    const seen = new Set<string>(), result: Category[] = [];
    while (id && !seen.has(id)) {
      seen.add(id);
      const c = byId.get(id);
      if (!c) break;
      result.push(c); id = c.parentId || "";
    }
    return result;
  }
  const vocabulary = [...new Set([...categories, ...products].flatMap(c => tokens(c.title)))];
  const raw = tokens(query.slice(0, 100));
  const resolved = raw.map(word => {
    const alias = aliases[word];
    if (alias) return alias;
    if (vocabulary.includes(word)) return word;
    // Preserve ordinary prefixes and exact grades; short fragments are never fuzzy-corrected.
    if (word.length < 4 || /\d/.test(word) || vocabulary.some(v => v.startsWith(word))) return word;
    const limit = word.length >= 7 ? 2 : 1;
    const candidates = vocabulary.filter(v => !/\d/.test(v) && Math.abs(v.length - word.length) <= limit)
      .map(v => ({ word: v, distance: distance(word, v) }))
      .filter(v => v.distance <= limit).sort((a, b) => a.distance - b.distance);
    // Avoid confidently choosing between equally plausible corrections.
    return candidates.length && (candidates.length === 1 || candidates[0].distance < candidates[1].distance)
      ? candidates[0].word : word;
  });
  function score(title: string, parents: Category[]) {
    const own = tokens(title);
    // Broad root headings can combine unrelated families (Balusters & Master Pillars).
    const context = parents.length > 1 ? parents.filter(c => c.parentId) : parents;
    const inherited = context.flatMap(c => tokens(c.title));
    if (selected && !parents.some(c => c._id === selected)) return -1;
    let score = 0;
    for (const term of resolved) {
      if (own.includes(term)) score += 10;
      else if (own.some(t => t.startsWith(term))) score += 6;
      else if (inherited.some(t => t === term || t.startsWith(term))) score += 2;
      else return -1;
    }
    return score;
  }
  const rankedProducts = products.map(item => ({item, score:score(item.title, lineage(item.categoryId))}))
    .filter(x => x.score >= 0).sort((a,b) => b.score - a.score || a.item.title.localeCompare(b.item.title)).map(x=>x.item);
  const rankedCategories = categories.map(item => ({item, score:score(item.title, lineage(item._id))}))
    .filter(x => x.score >= 0).sort((a,b) => b.score - a.score || a.item.order - b.item.order).map(x=>x.item);
  const changed = raw.some((word,i) => word !== resolved[i]);
  return { products: rankedProducts, categories: rankedCategories,
    suggestion: changed && (rankedProducts.length || rankedCategories.length)
      ? resolved.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ") : null };
}
