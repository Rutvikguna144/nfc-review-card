import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildReviewText, buildUpiString, normalizePhone, whatsappLink,
  telLink, validateShopConfig, visibleLinks, getLabels
} from "../src/logic.js";

test("buildReviewText joins selected points into one sentence", () => {
  assert.equal(
    buildReviewText("Shree Foods", ["the service was excellent", "the prices are honest"]),
    "Had a great experience at Shree Foods! The service was excellent, the prices are honest. Highly recommended!"
  );
});

test("buildReviewText dedupes, trims and handles empty selection", () => {
  assert.equal(buildReviewText("Shop", []), "");
  assert.equal(buildReviewText("", [" good quality. ", "good quality"]),
    "Had a great experience at this place! Good quality. Highly recommended!");
});

test("buildUpiString encodes payee and optional amount", () => {
  assert.equal(
    buildUpiString({ upiId: "shreefoods@okhdfcbank", businessName: "Shree Foods", amount: 250 }),
    "upi://pay?pa=shreefoods%40okhdfcbank&pn=Shree%20Foods&cu=INR&am=250.00"
  );
  assert.ok(!buildUpiString({ upiId: "a.b@upi", businessName: "A" }).includes("&am="));
  assert.ok(!buildUpiString({ upiId: "a.b@upi", businessName: "A", amount: -5 }).includes("&am="));
});

test("buildUpiString rejects invalid UPI IDs", () => {
  assert.throws(() => buildUpiString({ upiId: "not-an-id" }), /Invalid UPI ID/);
  assert.throws(() => buildUpiString({ upiId: "" }), /Invalid UPI ID/);
});

test("phone helpers normalize Indian numbers", () => {
  assert.equal(normalizePhone("+91 90000 00000"), "919000000000");
  assert.equal(normalizePhone("0091-90000-00000"), "919000000000");
  assert.equal(whatsappLink("+91 90000 00000", "Hi shop"), "https://wa.me/919000000000?text=Hi%20shop");
  assert.equal(whatsappLink("123"), "");
  assert.equal(telLink("+91 90000 00000"), "tel:+919000000000");
});

test("validateShopConfig accepts a complete shop and flags placeholders", () => {
  const good = validateShopConfig({
    businessName: "Shree Foods",
    googleReviewUrl: "https://g.page/r/example/review",
    upiId: "shreefoods@okhdfcbank",
    instagramUrl: "https://www.instagram.com/example/",
    whatsappNumber: "+91 90000 00000",
    language: "gu"
  });
  assert.deepEqual(good, { valid: true, errors: [], warnings: [] });

  const demo = validateShopConfig({ businessName: "Your Business Name", upiId: "yourbusiness@upi" });
  assert.equal(demo.valid, true);
  assert.equal(demo.warnings.length, 3); // name, missing review URL, UPI placeholder
});

test("validateShopConfig reports real errors", () => {
  const bad = validateShopConfig({
    businessName: "", googleReviewUrl: "not a url", upiId: "nope",
    whatsappNumber: "123", language: "fr"
  });
  assert.equal(bad.valid, false);
  assert.equal(bad.errors.length, 5);
});

test("visibleLinks hides blank options and keeps order", () => {
  assert.deepEqual(
    visibleLinks({ googleReviewUrl: "https://example.com", upiId: "a@upi", instagramUrl: "" }),
    ["review", "pay"]
  );
  assert.deepEqual(
    visibleLinks({
      googleReviewUrl: "https://example.com", upiId: "a@upi",
      whatsappNumber: "919000000000", instagramUrl: "https://instagram.com/x",
      mapsUrl: "https://maps.example.com", phoneNumber: "919000000000"
    }),
    ["review", "pay", "whatsapp", "instagram", "maps", "call"]
  );
  assert.deepEqual(visibleLinks({}), []);
});

test("getLabels falls back to Gujarati", () => {
  assert.equal(getLabels("hi").back, "← Wapas");
  assert.equal(getLabels("xx").back, "← Paachha");
});
