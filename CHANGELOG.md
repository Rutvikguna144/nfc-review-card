# Changelog

## 1.1.0 — 2026-12-21

- Extracted pure logic (review builder, UPI link, phone links, config
  validation, UI labels) into `src/logic.js` with unit tests.
- Config-driven WhatsApp, Directions and Call buttons; any button with
  blank details now hides itself.
- Language switcher on the page: English, Gujarati (Roman), Hindi (Roman),
  remembered per phone.
- Share button (native share sheet, copy-link fallback).
- Honest-review note under the suggested reviews.
- README, setup/config/printing docs, FAQ, shop-type examples, MIT license,
  contributing guide, CI test workflow and issue/PR templates.

## 1.0.0 — 2026-12-02

- First prototype: Google Review with copyable suggested reviews and a
  tap-to-build review, UPI Pay with QR code and amount field, Instagram
  link. Single-file page hosted on GitHub Pages, programmed into NFC cards.
