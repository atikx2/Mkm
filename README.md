# MKM Trading Company — Website

A fast, static, professional website for **MKM Trading Company** (Dhaka, Bangladesh) —
importer & supplier of overhead cranes, hoists, lifting equipment, crane accessories,
motors and genuine spare parts since 2009.

**Ordering happens on WhatsApp — by design.** There is no cart, no checkout, no online
payment and **no price displayed anywhere**. Every product card, every call-to-action and
the contact form open WhatsApp with a pre-written message, so the visitor only has to
press *Send*.

---

## ⚡️ শুরুতেই যা বদলাতে হবে (Quick start)

পুরো ওয়েবসাইটের ফোন, WhatsApp নম্বর, ইমেইল, ঠিকানা — সবই একটিমাত্র ফাইলে:
`assets/js/site.js` (উপরে `SITE` অংশ)।

1. `assets/js/site.js` খুলুন।
2. `whatsapp: '8801000000000'` — এখানে আপনার **আসল WhatsApp নম্বর** দিন।
   শুধু সংখ্যা, দেশের কোড সহ, `+` বা স্পেস ছাড়া। উদাহরণ: `8801712345678`
   (বাংলাদেশের ০১৭… নম্বরের শুরুতে `0` বাদ দিয়ে `880` বসবে)।
3. `phoneDisplay` — যে নম্বরটি ওয়েবসাইটে দেখা যাবে (যেমন `+880 1712-345678`)।
4. `email`, `address`, `hours`, `facebook` — আপনার তথ্য দিয়ে বদলান।
5. সেভ করলেই সব পেজে নতুন তথ্য দেখাবে।

> বর্তমানে নম্বরটি **প্লেসহোল্ডার** (`8801000000000`), তাই WhatsApp বাটনে ক্লিক করলে
> ভুল নম্বরে যাবে। আসল নম্বর বসালেই সব বাটন কাজ করবে।

---

## Files

```
index.html               Home — hero, categories, featured products, process, FAQ
products.html            Full catalogue with category filter, search & quick-view
about.html               Company story, values, what we do
contact.html             Contact details, WhatsApp enquiry form, map
404.html                 Friendly "page not found" page

assets/css/style.css     The whole design system (colours, type, layout, responsive)
assets/js/site.js        ★ Site settings + categories + product catalogue
assets/js/main.js        Behaviour: WhatsApp links, filters, search, modal, menu…
assets/img/              Photos, logo and favicon
```

## Editing content

**Change a phone number / address / hours** → `assets/js/site.js` → `SITE` object.
The HTML carries a readable fallback, but the JavaScript value wins on every page.

**Add or edit a product** → `assets/js/site.js` → `PRODUCTS` array:

```js
{
  id: 'wire-rope-electric-hoist',      // unique, no spaces
  name: 'Wire Rope Electric Hoist',
  category: 'hoists',                  // one of the CATEGORIES slugs
  image: 'assets/img/cat-electric-hoist.jpg',
  badge: 'In stock',                   // optional yellow label, leave '' for none
  featured: true,                      // show on the home page
  blurb: 'One short sentence about the product.',
  specs: ['Capacity 1–20 ton', 'Lift up to 30 m', '380–415 V / 3-phase']
}
```

**Add a category** → `CATEGORIES` array in the same file (`slug`, `name`, `short`,
`desc`, `image`). The home grid, the product filter and the contact form dropdown
all update automatically.

**Replace a photo** → drop a new file into `assets/img/` using the same file name
(or change the path in `site.js`). Recommended: 1200 × 900 px JPG, under 250 KB.

**Colours / fonts** → the `:root` block at the top of `assets/css/style.css`.

## WhatsApp behaviour

Every element with `data-wa` becomes a `wa.me` link automatically. An optional
`data-wa-msg="…"` sets the pre-filled message:

```html
<a class="btn btn--wa" href="#" data-wa
   data-wa-msg="Assalamu alaikum, I need a 5 ton hoist.">Chat on WhatsApp</a>
```

Product cards generate their own message, e.g.
*“I am interested in: Wire Rope Electric Hoist. Please share the price, availability
and delivery details.”*

## Seo & sharing

Each page has its own `<title>`, meta description and Open Graph tags. The home page
also includes `LocalBusiness` structured data (JSON-LD) — update the phone/e-mail there
as well when you change them in `site.js`.

## Publish on GitHub Pages

1. Push this branch / merge it into `main`.
2. Repository **Settings → Pages**.
3. *Build and deployment* → Source: **Deploy from a branch**.
4. Branch: **main** (or this branch for a preview), folder: **/ (root)** → **Save**.
5. The site appears at `https://<username>.github.io/<repo>/` within a minute or two.

`.nojekyll` is included so files are served exactly as they are. A custom domain
(e.g. `mkmtrading.com.bd`) can be added later under the same Pages settings.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

No build step, no dependencies, no framework — open the files and they work.

---

© MKM Trading Company. All rights reserved. Photos are illustrative; replace them with
your own product photography whenever it is available.
