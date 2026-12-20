# Setup guide — one shop, start to finish

You need: a GitHub account (free), the shop's Google review link, its UPI
ID, and optionally Instagram / WhatsApp / Maps links. No coding beyond
editing one config block.

## 1. Get the shop's Google review link

1. Open Google Maps / Google Business Profile for the shop (the owner must
   have claimed the listing).
2. Choose **Ask for reviews** and copy the short link it gives you.
3. Open the link once yourself — it should land on the review form for
   that exact shop.

If the shop has no Google listing yet, create one first; a review card
without a listing has nowhere to send people.

## 2. Copy this project

Fork this repo, or copy `index.html` + `src/` into a new repo. For several
shops in one repo, make one folder per shop (like `navjivan-foods/`) with
its own `index.html`; each folder gets its own URL.

## 3. Fill the CONFIG block

Edit the `CONFIG` values at the bottom of `index.html`. Field-by-field
help: [shop-config.md](shop-config.md). Start from an example in
[`../examples/`](../examples/) if that is easier.

Double-check the UPI ID by sending ₹1 to it from your own phone before any
card is printed. A wrong UPI ID on a printed card sends money to a
stranger.

## 4. Publish free on GitHub Pages

Repo → Settings → Pages → Source: **Deploy from a branch**, branch `main`,
folder `/ (root)`. After a minute the page is live at
`https://<username>.github.io/<repo>/`.

## 5. Put the link on the card

- **NFC:** open the free NFC Tools app → Write → URL record → paste the
  Pages URL → hold the chip to the phone. Lock the chip afterwards if the
  card will sit in public, so nobody can reprogram it.
- **QR backup:** print the same URL as a QR code on the card for phones
  without NFC. See [nfc-qr-printing.md](nfc-qr-printing.md).

## 6. Test like a customer

On a phone that is not yours if possible: tap the card, scan the QR, copy
a review and paste it on Google (don't submit a fake one — stop before
Submit), open the UPI screen and check the payee name matches the shop,
tap WhatsApp/Instagram/Maps/Call. Switch all three languages.

## Updating later

Change `CONFIG`, commit, wait a minute for Pages. The card link does not
change, so printed cards keep working.
