// Pure, dependency-free logic for the NFC Review Card page.
// Kept separate from the DOM so it can be unit-tested with `node --test`
// and reused by other shop pages.

export const SUPPORTED_LANGUAGES = ["en", "gu", "hi"];

export const LABELS = {
  en: {
    tagline: "Review, payment and follow — all in one tap.",
    nfcNote: "Opened from an NFC card — no app needed",
    review: "Google Review",
    reviewSub: "Leave a review — copy a ready-made one",
    pay: "UPI Pay",
    paySub: "GPay, PhonePe, Paytm — scan or tap",
    instagram: "Instagram",
    instagramSub: "Follow for offers and updates",
    whatsapp: "WhatsApp",
    whatsappSub: "Chat with the shop",
    maps: "Directions",
    mapsSub: "Open the shop location in Maps",
    call: "Call the shop",
    callSub: "Tap to call",
    share: "Share this page",
    back: "← Back",
    footer: "Keep the card on the counter — one customer tap opens everything here.",
    honestNote: "Please edit any suggested review so it matches your own real experience before posting."
  },
  gu: {
    tagline: "Review, payment ane follow — badhu ek j tap ma.",
    nfcNote: "NFC card thi khulyu chhe — koi app nahi joie",
    review: "Google Review",
    reviewSub: "Review aapo — ready-made review copy kari ne",
    pay: "UPI Pay",
    paySub: "GPay, PhonePe, Paytm — scan karo ke tap karo",
    instagram: "Instagram",
    instagramSub: "Follow karo — offers ane updates mate",
    whatsapp: "WhatsApp",
    whatsappSub: "Shop sathe chat karo",
    maps: "Directions",
    mapsSub: "Maps ma shop nu location kholo",
    call: "Shop ne call karo",
    callSub: "Call karva tap karo",
    share: "Aa page share karo",
    back: "← Paachha",
    footer: "Card counter par rakho — customer tap karse etle badhu ahi j malshe.",
    honestNote: "Suggested review ne tamara potana real experience mujab badli ne j post karo."
  },
  hi: {
    tagline: "Review, payment aur follow — sab ek hi tap mein.",
    nfcNote: "NFC card se khula hai — koi app nahi chahiye",
    review: "Google Review",
    reviewSub: "Review dein — ready-made review copy karke",
    pay: "UPI Pay",
    paySub: "GPay, PhonePe, Paytm — scan karein ya tap karein",
    instagram: "Instagram",
    instagramSub: "Offers aur updates ke liye follow karein",
    whatsapp: "WhatsApp",
    whatsappSub: "Shop se chat karein",
    maps: "Directions",
    mapsSub: "Maps mein shop ki location kholein",
    call: "Shop ko call karein",
    callSub: "Call karne ke liye tap karein",
    share: "Yeh page share karein",
    back: "← Wapas",
    footer: "Card counter par rakhein — customer tap karega to sab yahin milega.",
    honestNote: "Suggested review ko apne real experience ke hisaab se badal kar hi post karein."
  }
};

export function getLabels(language) {
  return LABELS[SUPPORTED_LANGUAGES.includes(language) ? language : "gu"];
}

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

/** Build one review sentence from the points a customer selected. */
export function buildReviewText(businessName, clauses) {
  const name = clean(businessName) || "this place";
  const unique = [];
  for (const clause of Array.isArray(clauses) ? clauses : []) {
    const text = clean(clause).replace(/[.!]+$/, "");
    if (text && !unique.includes(text)) unique.push(text);
  }
  if (!unique.length) return "";
  const joined = unique.join(", ");
  const sentence = joined.charAt(0).toUpperCase() + joined.slice(1);
  return `Had a great experience at ${name}! ${sentence}. Highly recommended!`;
}

/** Build a UPI deep link. Throws on an obviously invalid UPI ID. */
export function buildUpiString({ upiId, businessName, amount } = {}) {
  const id = clean(upiId);
  if (!/^[\w.\-]{2,}@[a-zA-Z][\w.\-]*$/.test(id)) {
    throw new Error("Invalid UPI ID");
  }
  let url = `upi://pay?pa=${encodeURIComponent(id)}&pn=${encodeURIComponent(clean(businessName) || "Shop")}&cu=INR`;
  const value = typeof amount === "string" ? Number(amount) : amount;
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    url += `&am=${value.toFixed(2)}`;
  }
  return url;
}

/** Keep only digits; drop a leading international "00" prefix. */
export function normalizePhone(phone) {
  let digits = clean(phone).replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  return digits;
}

export function whatsappLink(phone, message = "") {
  const digits = normalizePhone(phone);
  if (digits.length < 10) return "";
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink(phone) {
  const digits = normalizePhone(phone);
  return digits.length >= 10 ? `tel:+${digits}` : "";
}

function isHttpUrl(value) {
  try {
    const url = new URL(clean(value));
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Validate a shop config object (see examples/*.json).
 * Returns { valid, errors, warnings } — warnings are for placeholder
 * demo values that must be replaced before a real card is printed.
 */
export function validateShopConfig(config = {}) {
  const errors = [];
  const warnings = [];
  const name = clean(config.businessName);
  if (!name) errors.push("businessName is required");
  if (name === "Your Business Name") warnings.push("businessName is still the demo placeholder");

  for (const field of ["googleReviewUrl", "instagramUrl", "mapsUrl"]) {
    const value = clean(config[field]);
    if (value && !isHttpUrl(value)) errors.push(`${field} must be an http(s) URL`);
  }
  if (!clean(config.googleReviewUrl)) warnings.push("googleReviewUrl is blank — the review button will be hidden");

  const upiId = clean(config.upiId);
  if (upiId) {
    try { buildUpiString({ upiId, businessName: name }); }
    catch { errors.push("upiId does not look like a valid UPI ID"); }
    if (upiId === "yourbusiness@upi") warnings.push("upiId is still the demo placeholder");
  }

  for (const field of ["whatsappNumber", "phoneNumber"]) {
    const value = clean(config[field]);
    if (value && normalizePhone(value).length < 10) {
      errors.push(`${field} must contain at least 10 digits (with country code for WhatsApp)`);
    }
  }

  if (config.language && !SUPPORTED_LANGUAGES.includes(config.language)) {
    errors.push(`language must be one of: ${SUPPORTED_LANGUAGES.join(", ")}`);
  }
  return { valid: errors.length === 0, errors, warnings };
}

/** Which home-screen buttons should be visible for this config, in order. */
export function visibleLinks(config = {}) {
  const links = [];
  if (clean(config.googleReviewUrl)) links.push("review");
  if (clean(config.upiId)) links.push("pay");
  if (whatsappLink(config.whatsappNumber)) links.push("whatsapp");
  if (clean(config.instagramUrl)) links.push("instagram");
  if (clean(config.mapsUrl)) links.push("maps");
  if (telLink(config.phoneNumber)) links.push("call");
  return links;
}
