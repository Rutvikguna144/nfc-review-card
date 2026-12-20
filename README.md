# NFC Review Card

A free, mobile-first landing page for small shops. A customer taps an NFC
card (or scans a QR code) on the counter and one page opens with everything
the shop needs:

- ⭐ **Google Review** — pick what you liked, copy a ready review, paste it on Google
- 💳 **UPI Pay** — QR code + tap-to-pay button for GPay / PhonePe / Paytm / BHIM
- 💬 **WhatsApp** — chat with the shop
- 📸 **Instagram** — follow the shop
- 📍 **Directions** — open the shop location in Maps
- 📞 **Call** — tap to call the shop

Buttons with blank details hide themselves automatically, so a shop only
shows what it actually uses.

**Live demo:** https://rutvikguna144.github.io/nfc-review-card/
(the demo uses placeholder business details)

Built for small local shops in India — tea stalls, cafes, salons,
restaurants, general stores — where the owner has no website and no budget
for a paid review-card service. The page is plain HTML/CSS/JS, hosted free
on GitHub Pages, and works on any phone browser. No app, no login, no
tracking, no backend.

## How the tap flow works

```
NFC card / QR code on the counter
        │  customer taps or scans
        ▼
This page (one permanent link per shop)
        │
        ├── Google Review → copy review → paste on Google → submit
        ├── UPI Pay       → scan QR or tap → pay in any UPI app
        ├── WhatsApp / Instagram / Maps / Call
        └── Language switch: English · Gujarati · Hindi
```

The link programmed into the card never changes. If the shop changes its
UPI ID, Instagram handle or review link, only this page is updated — the
printed card and QR keep working.

## Set up a shop in 5 minutes

1. Fork or copy this repo (one copy per shop, or one folder per shop like
   `navjivan-foods/` in this repo).
2. Open `index.html` and edit the `CONFIG` block near the bottom:

   ```js
   var CONFIG = {
     businessName: "Shree Foods",
     googleReviewUrl: "https://g.page/r/…/review", // from Google Business Profile → Ask for reviews
     upiId: "shreefoods@okhdfcbank",
     instagramUrl: "https://www.instagram.com/shreefoods/",
     whatsappNumber: "+91 90000 00000", // blank = button hidden
     mapsUrl: "",                        // Google Maps share link, blank = hidden
     phoneNumber: "",                    // blank = hidden
     language: "gu"                      // "en", "gu" or "hi"
   };
   ```

   Ready-made starting points are in [`examples/`](examples/) — cafe,
   salon, restaurant and general store.
3. Publish with GitHub Pages (Settings → Pages → deploy from `main`, root).
4. Program the Pages URL into the NFC chip (e.g. with the free NFC Tools
   app) and print the same URL as a QR code on the card as a backup for
   phones without NFC.
5. Test on a real phone: tap, scan, copy a review, open the UPI app.

Full walkthrough: [docs/setup-guide.md](docs/setup-guide.md) ·
Config reference: [docs/shop-config.md](docs/shop-config.md) ·
Card/QR printing: [docs/nfc-qr-printing.md](docs/nfc-qr-printing.md) ·
FAQ: [docs/faq.md](docs/faq.md)

## Config reference

| Field | What it does | Blank means |
|---|---|---|
| `businessName` | Shop name shown at the top and used in reviews/UPI | Required |
| `googleReviewUrl` | "Ask for reviews" link from Google Business Profile | Review button hidden |
| `upiId` | Shop UPI ID, e.g. `shopname@okhdfcbank` | Pay button hidden |
| `instagramUrl` | Shop Instagram profile link | Instagram button hidden |
| `whatsappNumber` | Number with country code, e.g. `+91 …` | WhatsApp button hidden |
| `mapsUrl` | Google Maps share/directions link | Directions button hidden |
| `phoneNumber` | Number with country code | Call button hidden |
| `language` | Default UI language: `en`, `gu` or `hi` | Gujarati |

Customers can switch language on the page itself; their choice is
remembered on that phone.

## A note on suggested reviews

The review builder and preset texts are **starting points**. The page asks
customers to edit any suggested review so it matches their own real
experience before posting. Shops should never pressure customers, offer
rewards for 5 stars, or post reviews themselves — that breaks Google's
review policies and can get the business profile suspended.

## Project structure

```
index.html                  Demo shop page (edit CONFIG for a real shop)
navjivan-foods/index.html   Example of a second shop in its own folder
src/logic.js                Pure logic: review builder, UPI link, phone
                            links, config validation, UI labels (EN/GU/HI)
tests/logic.test.mjs        Unit tests (node --test)
examples/                   Placeholder configs: cafe, salon,
                            restaurant, general store
docs/                       Setup guide, config reference,
                            NFC/QR printing guide, FAQ
```

The page logic that can be tested without a browser lives in
`src/logic.js`; `index.html` imports it as an ES module, which GitHub
Pages serves as-is. There is no build step.

## Development

```sh
npm test          # run unit tests (Node 18+, no dependencies to install)
npm run serve     # serve locally at http://localhost:8000
```

## Roadmap

- [ ] Per-shop config loaded from a JSON file, so one repo serves many shops
- [ ] More UI languages (Marathi, Hindi script variants)
- [ ] Menu / price-list button for restaurants and salons
- [ ] Printable card templates (100×100 mm) with QR placement guides
- [ ] Accessibility pass with screen-reader testing on real devices

## Contributing

Issues and pull requests are welcome — especially translations, shop-type
examples, and fixes tested on real phones. See
[CONTRIBUTING.md](CONTRIBUTING.md).

## Maintainer

Built and maintained by **Rutvik Guna** for his NFC review-card work with
local shops in Gujarat, India.

## License

[MIT](LICENSE) — free to use for your own shop or clients. Keep the
copyright notice.
