# Contributing

Thanks for helping small shops get reviews and payments without paid tools.

## Good contributions

- **Translations** — add a language to `LABELS` in `src/logic.js` and a
  language button in `index.html`. Keep labels short; they are read on a
  phone at a shop counter.
- **Shop examples** — a new placeholder config in `examples/` for a shop
  type that is missing (bakery, mobile repair, coaching class…).
- **Real-phone fixes** — if a button, QR code or UPI link misbehaves on a
  specific phone/browser, an issue with the phone model and browser name
  is gold.
- **Docs** — clearer setup steps, especially for first-time GitHub users.

## Rules

- No real shop data in examples or tests: no real UPI IDs, phone numbers,
  review links or customer details. Placeholders only.
- No tracking, analytics or third-party scripts beyond the QR library
  already used. The page must stay fast on cheap phones and slow networks.
- Suggested reviews must stay honest: customers edit them to match their
  own experience. No fake-review generators, no star-rating tricks.
- Keep the page working with JavaScript modules served statically — no
  build step, no framework.

## Before opening a pull request

```sh
npm test
npm run serve   # open http://localhost:8000 and tap through every button
```

Check the page at a small phone width, in light and dark mode, and in all
three languages.
