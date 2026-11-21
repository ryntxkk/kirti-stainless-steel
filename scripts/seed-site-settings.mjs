import {readFile} from "node:fs/promises";
const project=process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,dataset=process.env.NEXT_PUBLIC_SANITY_DATASET||"production",token=process.env.SANITY_WRITE_TOKEN;
if(!project||!token) {console.error("Missing local Sanity configuration.");process.exit(1)}
const settings=JSON.parse(await readFile(new URL("../src/data/site-settings.json",import.meta.url),"utf8"));
settings.whyChooseUs=settings.whyChooseUs.map((x,i)=>({...x,_key:"point-"+i,_type:"object"}));
const faqs=JSON.parse(await readFile(new URL("../src/data/faqs.json",import.meta.url),"utf8"));
const mutations=[{createIfNotExists:{_id:"siteSettings",_type:"siteSettings",...settings}},...faqs.map((faq,i)=>({createIfNotExists:{...faq,_type:"faq",order:i}}))];
try{const response=await fetch("https://"+project+".api.sanity.io/v2026-01-01/data/mutate/"+dataset,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({mutations}),signal:AbortSignal.timeout(15000)});if(!response.ok)throw Error();console.log("Shop settings created if absent. Existing settings preserved. No products created.");}catch{console.error("Could not initialise settings; check access privately.");process.exitCode=1;}
