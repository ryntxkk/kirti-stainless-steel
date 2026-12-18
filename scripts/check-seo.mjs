// Read-only audit of public pages. No forms submitted or credentials used.
const base = new URL(process.env.TEST_BASE_URL || "https://kirtistainlesssteel.com").origin;
const canonicalBase = new URL(process.env.TEST_CANONICAL_URL || base).origin;
const response = await fetch(base + "/sitemap.xml", { signal: AbortSignal.timeout(30000) });
if (!response.ok) throw new Error("Sitemap returned HTTP " + response.status);
const sitemap = await response.text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
if (urls.some(url => new URL(url).origin !== canonicalBase)) throw new Error("Unexpected domain in sitemap");
if (new Set(urls).size !== urls.length) throw new Error("Duplicate URLs in sitemap");
const failures = [], titles = new Map();
let next = 0, checked = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < urls.length) {
    const url = urls[next++];
    try {
      // A local production build can publish canonical .com links. Test its
      // local pages instead of accidentally crawling the deployed site.
      const response = await fetch(base + new URL(url).pathname, {
        signal: AbortSignal.timeout(30000), redirect: "manual",
      });
      const html = await response.text();
      const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
      const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1];
      const issues = [];
      if (response.status !== 200) issues.push("HTTP " + response.status);
      if (!title) issues.push("missing title");
      if (title && (title.match(/Kirti Stainless Steel/g) || []).length > 1) issues.push("repeated brand in title");
      if (title && titles.has(title)) issues.push("duplicate title: " + titles.get(title));
      if (title) titles.set(title, url);
      if (!/<meta[^>]*name="description"[^>]*content="[^"]+"/i.test(html)) issues.push("missing description");
      if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) issues.push("H1 count must be one");
      if (canonical?.replace(/\/$/, "") !== url.replace(/\/$/, "")) issues.push("canonical mismatch");
      if (!/property="og:image"/.test(html)) issues.push("missing share image");
      if (/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html)) issues.push("public page noindex");
      for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(m[1]);
      if (issues.length) failures.push({ url, issues });
      checked++;
    } catch (error) { failures.push({ url, issues: [error.name] }); }
  }
}));
console.log(JSON.stringify({ checked, failures }, null, 2));
process.exitCode = failures.length || !checked ? 1 : 0;
