# FAQ

**Does the customer need an app?**
No. NFC opens the link in the phone browser; the QR code works with the
camera app.

**Which phones support NFC tap?**
Most iPhones (XS and newer read NFC in the background) and many Android
phones. That is why every card should also carry the QR backup.

**Is hosting really free?**
Yes — GitHub Pages hosts the static page free. There is no backend,
database or per-tap cost in this project.

**Can one card serve two shops?**
No — one card, one permanent URL, one shop. Use a folder per shop (like
`navjivan-foods/`) or a repo per shop.

**The shop changed its UPI ID / Instagram. New card?**
No. Edit `CONFIG`, publish, done. The printed card link stays the same.

**Will Google punish suggested reviews?**
Google's policy bans fake reviews and incentives for positive reviews. The
suggested texts here are prompts; the page tells customers to edit them to
match their own real experience. Never pay for reviews, never ask only
happy customers, and never post reviews for customers yourself.

**Can I remove the UPI or Instagram button?**
Yes — leave that config field blank and the button hides itself.

**What languages does the page speak?**
English, Roman Gujarati and Roman Hindi out of the box, switchable on the
page. More languages can be added in `src/logic.js` (`LABELS`).
