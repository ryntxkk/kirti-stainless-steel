import test from "node:test";
import assert from "node:assert/strict";
import { searchCatalog } from "../src/lib/search.ts";
const categories = [
 {_id:"b",title:"Balusters & Master Pillars",slug:"balusters",parentId:null,order:1},
 {_id:"bb",title:"Balusters",slug:"balusters",parentId:"b",order:1},
 {_id:"p",title:"Pipes",slug:"pipes",parentId:null,order:2},
 {_id:"r",title:"Railings",slug:"railings",parentId:null,order:3},
];
const products = [
 {_id:"1",title:"Square Baluster",categoryId:"bb"},
 {_id:"2",title:"Jindal 304 Pipe",categoryId:"p"},
 {_id:"3",title:"Glass Railing",categoryId:"r"},
 {_id:"4",title:"Wooden Master Pillar",categoryId:"b"},
];
test("common misspellings and Hindi/Hinglish return the actual matching products",()=>{
 for(const q of ["balaster","baluster","blaster","बलास्टर","बलस्टर","balutser"]) {
  const r=searchCatalog(q,categories,products);
  assert.ok(r.products.some(p=>p._id==="1"),q);
  if(q!=="baluster") assert.equal(r.suggestion,"Baluster",q);
 }
 for(const q of ["कांच रेलिंग","kaanch reling","glass railing"]) {
  assert.deepEqual(searchCatalog(q,categories,products).products.map(p=>p._id),["3"],q);
 }
 assert.deepEqual(searchCatalog("लकड़ी पिलर",categories,products).products.map(p=>p._id),["4"]);
 assert.deepEqual(searchCatalog("पाइप",categories,products).products.map(p=>p._id),["2"]);
});
test("exact queries, grades, empty queries and selected categories stay precise",()=>{
 assert.equal(searchCatalog("baluster",categories,products).suggestion,null);
 assert.equal(searchCatalog("glass 316",categories,products).products.length,0);
 assert.equal(searchCatalog("999",categories,products).products.length,0);
 assert.equal(searchCatalog("zzzzzzzz",categories,products).suggestion,null);
 assert.equal(searchCatalog("blaster",categories,products,"p").products.length,0);
 assert.equal(searchCatalog("",categories,products).products.length,4);
 assert.equal(searchCatalog("sq",categories,products).suggestion,null);
 assert.equal(searchCatalog("balaster",categories,products,"b").products[0]._id,"1");
});
test("new admin names are fuzzy searchable without adding aliases",()=>{
 const added=[...products,{_id:"5",title:"Titanium Coupler",categoryId:"p"}];
 assert.equal(searchCatalog("couplre",categories,added).products[0]._id,"5");
 assert.equal(searchCatalog("couplre",categories,added).suggestion,"Coupler");
});

test("a shared root does not include unrelated sibling families",()=>{
 const cs=[...categories,{_id:"mp",title:"Master Pillars",slug:"master",parentId:"b",order:2},
 {_id:"w",title:"Wooden",slug:"wooden",parentId:"mp",order:1}];
 const ps=[{_id:"wood",title:"Decorative Wooden",categoryId:"w"}];
 const r=searchCatalog("blaster",cs,ps);
 assert.equal(r.products.length,0);
 assert.ok(!r.categories.some(c=>c._id==="w"||c._id==="mp"));
});

test("all 76 real category names can find themselves", async()=>{
 const {readFile}=await import("node:fs/promises");
 const cats=JSON.parse(await readFile(new URL("../src/data/categories.json",import.meta.url),"utf8"));
 for(const c of cats) assert.ok(searchCatalog(c.title,cats,[]).categories.some(x=>x._id===c._id),c.title);
});
test("every curated spelling and Hindi alias matches its catalogue family", async()=>{
 const {readFile}=await import("node:fs/promises");
 const {searchVariants}=await import("../src/lib/search.ts");
 const cats=JSON.parse(await readFile(new URL("../src/data/categories.json",import.meta.url),"utf8"));
 for(const [target,variants] of Object.entries(searchVariants)) {
   const expected=searchCatalog(target,cats,[]).categories.map(c=>c._id).sort();
   assert.ok(expected.length,target);
   for(const variant of variants) assert.deepEqual(searchCatalog(variant,cats,[]).categories.map(c=>c._id).sort(),expected,target+" <- "+variant);
 }
});
test("compound aliases preserve intent and grades do not prefix-match",async()=>{
 const {readFile}=await import("node:fs/promises");
 const cats=JSON.parse(await readFile(new URL("../src/data/categories.json",import.meta.url),"utf8"));
 for(const q of ["jhula chain","झूला चेन","jula chian"])
  assert.ok(searchCatalog(q,cats,[]).categories.some(c=>c.title==="Jhula Chain"),q);
 assert.ok(searchCatalog("एस एस पाइप",cats,[]).categories.length===0);
 assert.ok(searchCatalog("s s ball",cats,[]).categories.some(c=>c.title==="SS Ball"));
 const ps=[{_id:"grade",title:"Pipe 3040",categoryId:"p"}];
 assert.equal(searchCatalog("304",categories,ps).products.length,0);
 assert.equal(searchCatalog("316",categories,products).products.length,0);
});
