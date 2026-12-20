# NFC chip + QR card printing guide

## Chip choice

- **NTAG213/215/216 stickers or cards** are the common choice. A URL
  record for a GitHub Pages link fits easily on NTAG213.
- Stick the chip inside/behind the printed card, away from metal. Metal
  surfaces and foil printing block NFC — test the finished card, not just
  the bare chip.
- After writing the URL, consider locking the chip (NFC Tools → Other →
  Lock tag) so a stranger cannot reprogram a counter card. Locking is
  permanent: only lock when the URL is final.

## Card design basics

- Big tap area: mark a clear "TAP HERE" zone over the chip position.
  Customers tap where the design tells them to.
- Print the QR code of the **same URL** on the card as a backup; many
  budget Android phones have no NFC.
- Add the shop name and one line of instruction in the local language,
  e.g. "Tap karo — Review aapo" (Gujarati) / "Tap karein — Review dein".
- Keep the QR at least ~25×25 mm with a white quiet zone around it, and
  test-scan the printed proof from arm's length in shop lighting.

## Before mass printing

1. Print one proof card.
2. Tap it with 2–3 different phones (one iPhone, one budget Android).
3. Scan the QR with the camera app.
4. Check the page that opens is the right shop, and the UPI payee name and
   Google review target are correct.
5. Only then print the batch.
