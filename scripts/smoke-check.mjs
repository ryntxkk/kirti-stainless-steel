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
const feed = await fetch(base + "/api/updates");
assert.equal(feed.status, 200, "recent updates endpoint");
const payload = await feed.json();
assert.deepEqual(Object.keys(payload).sort(), ["now", "updates"]);
assert.ok(Number.isFinite(payload.now) && Array.isArray(payload.updates));
assert.ok(payload.updates.length <= 3);
let previous = payload.now;
for (const item of payload.updates) {
  const time = Date.parse(item.publishedAt);
  assert.ok(time <= previous && time > payload.now - 86400000, "recent posts must be ordered and under 24 hours old");
  previous = time;
}
const latest = await fetch(base + "/api/updates?view=latest");
assert.equal(latest.status, 200, "updates page refresh");
const gallery = await latest.json();
assert.deepEqual(Object.keys(gallery).sort(), ["now", "updates"]);
assert.ok(Number.isFinite(gallery.now) && Array.isArray(gallery.updates));
assert.ok(gallery.updates.length <= 6);
previous = gallery.now;
for (const item of gallery.updates) {
  const time = Date.parse(item.publishedAt);
  assert.ok(time <= previous, "updates page must stay newest first");
  if (item.album) {
    assert.ok(item.album.length > 1 && item.album.length <= 10);
    assert.ok(item.image?.url === item.album[0].url, "gallery cover must match the first photo");
  }
  previous = time;
}
const legacy = await fetch(base + "/updates?page=2", { redirect: "manual" });
assert.equal(legacy.status, 308);
assert.equal(new URL(legacy.headers.get("location"), base).pathname, "/updates");
assert.equal(
  (await fetch(base + "/quick-post/sw.js")).headers.get(
    "service-worker-allowed",
  ),
  "/quick-post",
);
console.log(
  "All route, metadata, manifest and unauthenticated API checks passed. External integrations still need real accounts.",
);
