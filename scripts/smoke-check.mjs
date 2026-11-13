import assert from "node:assert/strict";
const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const routes = [
  "/",
  "/products",
  "/products/balusters-and-master-pillars/master-pillars/wooden",
  "/search?q=glass",
  "/updates",
  "/gallery",
  "/about",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/quick-post",
  "/studio",
];
for (const route of routes) {
  const r = await fetch(base + route);
  assert.equal(r.status, 200, route);
  const html = await r.text();
  assert.equal(
    (html.match(/<h1[ >]/g) || []).length,
    1,
    route + " should contain one H1",
  );
  assert.ok(html.includes("<title>"), route + " needs title");
  assert.ok(!html.includes("Internal Server Error"), route);
  console.log("OK " + route);
}
for (const route of [
  "/robots.txt",
  "/sitemap.xml",
  "/manifest.webmanifest",
  "/quick-post/manifest.webmanifest",
  "/quick-post/sw.js",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-512.png",
  "/favicon.ico",
  "/opengraph-image",
]) {
  const r = await fetch(base + route);
  assert.equal(r.status, 200, route);
  console.log("OK " + route);
}
assert.equal((await fetch(base + "/this-page-does-not-exist")).status, 404);
assert.equal(
  (
    await fetch(base + "/api/quick-post", {
      method: "POST",
      headers: {
        origin: "https://evil.invalid",
        "Content-Type": "application/json",
      },
      body: "{}",
    })
  ).status,
  403,
);
assert.equal(
  (
    await fetch(base + "/api/quick-post", {
      method: "POST",
      headers: {
        origin: "http://localhost:3000",
        "Content-Type": "application/json",
      },
      body: "{}",
    })
  ).status,
  403,
);
assert.equal(
  (await fetch(base + "/api/quick-post/login", { method: "GET" })).status,
  405,
);
assert.ok(
  (await (await fetch(base + "/robots.txt")).text()).includes("Disallow: /"),
);
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
assert.ok(
  sitemap.includes(
    "/products/balusters-and-master-pillars/master-pillars/wooden",
  ),
);
assert.ok(!sitemap.includes("/quick-post"));
assert.ok(!sitemap.includes("/studio"));
assert.equal(
  (await fetch(base + "/quick-post/sw.js")).headers.get(
    "service-worker-allowed",
  ),
  "/quick-post",
);
console.log(
  "All route, metadata, manifest and unauthenticated API checks passed. External integrations still need real accounts.",
);
