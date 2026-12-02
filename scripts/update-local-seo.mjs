import { readFile, writeFile } from 'node:fs/promises';

// Targeted content migration. Never overwrites independently edited CMS text.
const descriptions = {
  'staircase-railing': 'Explore stainless steel staircase railing designs in Patna. Share a staircase photo, flight length and preferred railing style with Kirti Stainless Steel. Discuss the handrail, baluster spacing, material grade and finish before requesting a quotation.',
  'balcony-railing': 'Compare balcony railing designs for your home or building in Patna. Send the balcony measurements and a photo of the fixing surface so our team can discuss the layout, height, finish and fabrication requirements with you.',
  'glass-railing': 'Explore glass railing designs for stairs and balconies in Patna. Discuss the glass panels, supporting posts, handrail and fittings together. Share your design and measurements; confirm glass specifications, fixing details and installation arrangements with the shop.',
  'ss-glass-railing': 'Stainless steel and glass railing combines metal supports with glass panels. Browse design references and ask Kirti Stainless Steel in Patna about suitable posts, pipes and glass fittings. Confirm dimensions, steel grade, finish and glass requirements before ordering.',
  'balusters': 'Balusters form the repeated supports beneath a railing handrail. Explore standard, colour, square laser-printed and acrylic baluster categories at Kirti Stainless Steel in Patna. Share the design, required height and quantity to discuss a matching option.',
  'master-pillars': 'Master pillars create a prominent starting point or end point for a staircase railing. Explore stainless steel, steel, glass, wooden and cement pillar categories in Patna. Send a design photo and confirm the height, base size, finish and handrail connection with our team.',
};
const settingsPath = new URL('../src/data/site-settings.json', import.meta.url);
const categoryPath = new URL('../src/data/categories.json', import.meta.url);
const settings = JSON.parse(await readFile(settingsPath, 'utf8'));
const categories = JSON.parse(await readFile(categoryPath, 'utf8'));
const hero = {
  heroTitle: 'Stainless steel.\nMade for Patna.',
  heroDescription: 'Explore railings, balusters, master pillars, pipes and fittings at Kirti Stainless Steel in Phulwari Sharif, Patna. Share your design or measurements for a fabrication or wholesale enquiry.',
};
const changes = categories.filter(c => descriptions[c.slug]).map(c => ({id:c._id, before:c.description, after:descriptions[c.slug]}));
if (process.argv.includes('--cms')) {
  const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const token = process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_WRITE_TOKEN;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
  if (!project || !token) throw new Error('CMS configuration missing; no changes made.');
  const api = `https://${project}.api.sanity.io/v2026-01-01/data`;
  const query = '*[_id == "siteSettings" || _type == "category"]{_id,_rev,description,heroTitle,heroDescription}';
  const response = await fetch(`${api}/query/${dataset}?query=${encodeURIComponent(query)}`);
  if (!response.ok) throw new Error(`CMS read failed: ${response.status}`);
  const {result} = await response.json();
  const mutations = [];
  for (const change of changes) {
    const doc = result.find(d => d._id === change.id);
    if (doc && doc.description === change.before && doc.description !== change.after) mutations.push({patch:{id:doc._id,ifRevisionID:doc._rev,set:{description:change.after}}});
  }
  const doc = result.find(d => d._id === 'siteSettings');
  if (doc && doc.heroTitle === settings.heroTitle && doc.heroDescription === settings.heroDescription && doc.heroTitle !== hero.heroTitle) mutations.push({patch:{id:doc._id,ifRevisionID:doc._rev,set:hero}});
  if (mutations.length) {
    const saved = await fetch(`${api}/mutate/${dataset}`, {method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify({mutations})});
    if (!saved.ok) throw new Error(`CMS write failed: ${saved.status}`);
  }
  console.log(`Updated ${mutations.length} matching CMS documents.`);
}
Object.assign(settings, hero);
for (const category of categories) if (descriptions[category.slug]) category.description = descriptions[category.slug];
await writeFile(settingsPath, JSON.stringify(settings,null,2)+'\n');
await writeFile(categoryPath, JSON.stringify(categories,null,2)+'\n');
console.log('Updated local homepage and six category descriptions.');
