# Shop config reference

All shop details live in one `CONFIG` block at the bottom of `index.html`.
The same shape is used by the JSON files in [`../examples/`](../examples/),
and `validateShopConfig()` in `src/logic.js` checks it (the page logs
problems to the browser console).

| Field | Example | Notes |
|---|---|---|
| `businessName` | `"Shree Foods"` | Shown at the top; also used inside built reviews and as the UPI payee name. |
| `googleReviewUrl` | `"https://g.page/r/…/review"` | From Google Business Profile → Ask for reviews. Blank hides the review button. |
| `upiId` | `"shreefoods@okhdfcbank"` | The shop's UPI ID/VPA. Test with ₹1 before printing. Blank hides UPI Pay. |
| `instagramUrl` | `"https://www.instagram.com/shreefoods/"` | Blank hides Instagram. |
| `whatsappNumber` | `"+91 90000 00000"` | Must include country code. Blank hides WhatsApp. |
| `mapsUrl` | `"https://maps.app.goo.gl/…"` | Share link from Google Maps. Blank hides Directions. |
| `phoneNumber` | `"+91 90000 00000"` | Blank hides Call. |
| `language` | `"gu"` | Default UI language: `en`, `gu` (Roman Gujarati) or `hi` (Roman Hindi). Customers can switch on the page. |

## Rules that keep a card safe

- **Never commit a real shop's details to a public example.** Examples in
  this repo are placeholders. A real shop page obviously shows its own
  public links — that is the point of the card — but keep personal mobile
  numbers off the page unless the owner agrees to publish them.
- **One permanent URL per shop.** Print/program only that URL. Change
  details behind it as often as needed.
- **Verify before printing:** review link opens the right shop, UPI payee
  name matches, WhatsApp opens the right number.
