import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { socialUrl } from "../src/lib/social.ts";
import {
  secureEqual,
  signSession,
  verifySession,
  SESSION_SECONDS,
  privateId,
} from "../src/lib/security.ts";
import {
  categoryPath,
  descendants,
  productPath,
  whatsappLink,
} from "../src/lib/catalog.ts";
test("rejects hostile, non-HTTPS and credentialed social URLs", () => {
  for (const u of [
    "http://facebook.com/post",
    "https://facebook.com.evil.test/post",
    "https://evilfacebook.com/post",
    "https://instagram.com@evil.test/p/a",
    "javascript:alert(1)",
    "https://user:pass@facebook.com/post",
    "https://facebook.com:8443/post",
    "https://127.0.0.1/post",
    "https://youtube.com/watch?v=abcdefghijk",
  ]) {
    assert.equal(socialUrl(u), null, u);
  }
});
test("accepts supported links and safely builds embeds", () => {
  assert.equal(
    socialUrl("https://www.instagram.com/reel/Ab_123/?igsh=abc")?.embed,
    "https://www.instagram.com/reel/Ab_123/embed/",
  );
  assert.equal(socialUrl("https://fb.watch/abc/")?.embed, null);
  assert.equal(
    socialUrl("https://www.facebook.com/shop/posts/123")?.platform,
    "Facebook",
  );
  assert.equal(
    socialUrl("https://youtu.be/abcdefghijk", true)?.embed,
    "https://www.youtube-nocookie.com/embed/abcdefghijk",
  );
  assert.equal(
    socialUrl("https://www.instagram.com/p/a/?utm_source=test")?.url,
    "https://www.instagram.com/p/a/",
  );
});
test("session expiry, tampering and rotation are enforced", () => {
  const secret = "test-only-secret".repeat(4),
    pin = "12345678",
    now = 1700000000000;
  const token = signSession(secret, pin, now);
  assert.equal(verifySession(token, secret, pin, now + 1), true);
  assert.equal(verifySession(token + "x", secret, pin, now), false);
  assert.equal(verifySession(token, secret, "87654321", now), false);
  assert.equal(verifySession(token, "changed", pin, now), false);
  assert.equal(
    verifySession(token, secret, pin, now + SESSION_SECONDS * 1000),
    false,
  );
  assert.equal(verifySession("garbage", secret, pin, now), false);
  assert.equal(secureEqual("one", "one"), true);
  assert.equal(secureEqual("one", "two"), false);
  assert.notEqual(privateId("ip", "salt-a"), privateId("ip", "salt-b"));
});
test("seed tree contains only approved categories and unique routes", async () => {
  const c = JSON.parse(
    await readFile(
      new URL("../src/data/categories.json", import.meta.url),
      "utf8",
    ),
  );
  assert.equal(c.filter((x) => !x.parentId).length, 7);
  const paths = c.map((x) => categoryPath(x, c));
  assert.equal(new Set(paths).size, c.length);
  assert.ok(
    paths.includes(
      "/products/balusters-and-master-pillars/master-pillars/wooden",
    ),
  );
  for (const x of c)
    if (x.parentId) assert.ok(c.some((p) => p._id === x.parentId));
  assert.ok(
    !/hospital|zig-zag|maharaja|rajwadi|sliding gate|wall-mounted/i.test(
      JSON.stringify(c),
    ),
  );
  assert.ok(!c.some((x) => x._type === "product"));
  const root = c.find((x) => x.slug === "balusters-and-master-pillars");
  assert.equal(descendants(root._id, c).size, 12);
});
test("product route follows category and WhatsApp text is encoded", () => {
  const c = [
    { _id: "a", slug: "railings", parentId: null },
    { _id: "b", slug: "glass", parentId: "a" },
  ];
  assert.equal(
    productPath({ slug: "sample", categoryId: "b" }, c),
    "/products/railings/glass/sample",
  );
  assert.equal(whatsappLink(), null);
  assert.equal(
    whatsappLink("+91 12345 67890", "A & B?"),
    "https://wa.me/911234567890?text=A%20%26%20B%3F",
  );
});
