import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { enquiryError, enquiryMessage, readEnquiry } from "../src/lib/enquiry.ts";
import { shopMapEmbed } from "../src/lib/shop-map.ts";
import { whatsappLink } from "../src/lib/catalog.ts";

const values = {
  name: "Test Customer",
  phone: "+91 (98765) 43210",
  product: "Glass & steel",
  message: "Please quote for 20 feet.",
};

test("enquiry fields are trimmed and empty or malformed contact data is rejected", () => {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, " " + value + " ");
  assert.deepEqual(readEnquiry(data), values);
  assert.equal(enquiryError(values), null);
  for (const phone of ["+91-----", "98765+43210", "1234567890123456", "abcdefghi", "-----9876543210", "(9876543210"]) {
    assert.equal(enquiryError({ ...values, phone })?.field, "phone");
  }
  data.set("name", "   ");
  assert.equal(enquiryError({ ...values, name: "..." })?.field, "name");
  assert.equal(enquiryError({ ...values, message: ".........." })?.field, "message");
  assert.equal(enquiryError({ ...values, name: "अजय", message: "स्टील की रेलिंग चाहिए" }), null);
  assert.equal(enquiryError(readEnquiry(data))?.field, "name");
  data.set("name", values.name);
  data.set("message", "   one        ");
  assert.equal(enquiryError(readEnquiry(data))?.field, "message");
});

test("WhatsApp preserves product, phone and message while dropping page tracking data", () => {
  const page = new URL("https://example.org/products/glass?campaign=123#enquiry");
  const message = enquiryMessage(values, page);
  const link = new URL(whatsappLink("+91 98765 43210", message));
  assert.equal(link.searchParams.get("text"), message);
  assert.ok(message.includes("Product: Glass & steel"));
  assert.ok(message.includes(values.phone));
  assert.ok(message.includes(values.message));
  assert.ok(message.endsWith("Page: https://example.org/products/glass"));
  assert.ok(!enquiryMessage({ ...values, product: "" }, page).includes("Product:"));
});

test("the approved Maps fallback uses the shop pin and respects the owner settings", async () => {
  const settings = JSON.parse(await readFile(new URL("../src/data/site-settings.json", import.meta.url), "utf8"));
  const embed = new URL(shopMapEmbed(settings));
  assert.equal(embed.searchParams.get("q"), "25.5814037,85.0741729");
  assert.equal(embed.searchParams.get("output"), "embed");
  for (const overrides of [
    { showShopDetails: false }, { address: "" }, { mapUrl: "" },
    { mapUrl: "https://www.google.com/maps/place/Another+shop" },
    { mapEmbedUrl: "https://www.google.com.example.org/maps/embed" },
    { mapEmbedUrl: "https://www.google.com/maps/place/Not+an+embed" },
  ]) assert.equal(shopMapEmbed({ ...settings, ...overrides }), null);
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=example";
  assert.equal(shopMapEmbed({ ...settings, mapEmbedUrl }), mapEmbedUrl);
  assert.equal(shopMapEmbed({ ...settings, mapEmbedUrl, showShopDetails: false }), null);
});
