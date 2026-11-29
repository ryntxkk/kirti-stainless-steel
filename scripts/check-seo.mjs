// Read-only audit of public pages. No forms submitted or credentials used.
const base = (process.env.TEST_BASE_URL || "https://kirti-stainless-steel.netlify.app").replace(/\/$/, "");
const sitemap = await fetch(base + "/sitemap.xml").then(r => r.text());
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]).filter(u => !u.includes("/updates/"));
const failures = [], titles = new Map();
let next = 0, checked = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < urls.length) {
    const url = urls[next++];
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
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
