# MKM Trading Company — Website + Admin Panel

A fast, static website for **MKM Trading Company** (Dhaka) — importer & supplier of
overhead cranes, hoists, lifting equipment, crane accessories, motors and genuine spare
parts since 2009.

**Orders happen on WhatsApp — by design.** There is no cart, no checkout, no online
payment and **no price displayed anywhere**. Every product card has a green
**Order Now** button that opens WhatsApp with the product name and reference code
already written, and the floating buttons keep WhatsApp + Call one tap away.

All content — logo, products, categories, contact details, hero copy and SEO — is
managed from a built-in **admin panel** at `/admin/`.

---

## ⚡️ প্রথম কাজগুলো (Quick start)

### 1. WhatsApp নম্বর বসান

দুটো উপায়:

- **অ্যাডমিন প্যানেল দিয়ে (সহজ):** `আপনার-সাইট/admin/` খুলুন → GitHub token দিয়ে connect করুন →
  **Contact & WhatsApp** → নম্বর বসিয়ে **Publish changes**।
- **ফাইল এডিট করে:** `data/content.json` → `settings.whatsapp` এবং `settings.phoneDisplay`
  বদলে commit করুন।

`whatsapp`-এ শুধু সংখ্যা, দেশের কোড সহ, `+` বা স্পেস ছাড়া — যেমন `8801712345678`
(বাংলাদেশের `017…` নম্বরের শুরুতে `0` বাদ দিয়ে `880` বসবে)।

> এখন নম্বরটি **প্লেসহোল্ডার** (`8801000000000`), তাই বাটনগুলো আসল নম্বর বসানো পর্যন্ত
> ভুল জায়গায় যাবে। অ্যাডমিন ড্যাশবোর্ডের “Site health” এই কাজটি মনে করিয়ে দেবে।

### 2. GitHub Pages চালু করুন

Repository → **Settings → Pages → Deploy from a branch** → Branch: `main`
(বা প্রিভিউর জন্য এই branch), folder: **/ (root)** → **Save**।
লিংক হবে: `https://<username>.github.io/<repo>/`

---

## 🛠 Admin panel

`https://<your-site>/admin/`

| Section | What you control |
|---|---|
| **Dashboard** | Site health checks, stats, quick links, publish |
| **Products** | Add / edit / delete products, badge, “featured on home”, photo upload, specifications |
| **Categories** | Add / edit / delete the 8 product divisions (image, name, blurb) |
| **Branding & logo** | Header logo, footer logo, favicon, hero photo — upload straight from the panel |
| **Contact & WhatsApp** | WhatsApp number, phone, e-mail, address, hours, Facebook, map text, Order Now label |
| **Home page** | Hero badge, headline, gold highlight, intro text, buttons, bullet points, the four statistics |
| **SEO & sharing** | Per-page titles & descriptions, keywords, share image, Google Analytics ID |
| **Backup** | Download `content.json`, restore a backup, reset connection |

**Publishing.** Nothing appears on the live site until you press **Publish changes**.
The panel commits `data/content.json` to the branch via the GitHub API; GitHub Pages
rebuilds in about a minute. Uploaded images are committed immediately and are only used
by the page once you publish the content that references them.

**Signing in.** Create a *fine-grained personal access token* on GitHub
(Settings → Developer settings → Fine-grained tokens) with:

- Repository access: **Only select repositories** → this repository
- Repository permissions → **Contents: Read and write**

Paste it into the admin login. The token is kept in `sessionStorage` (or
`localStorage` if you tick “Remember this device”) — it never leaves your browser
except as a request to `api.github.com`. Sign out to clear it.

**Sample mode.** “Explore the panel with sample data” loads the current content without a
token so you can click around; publishing is disabled there.

> The admin page is `noindex, nofollow` and is not linked from the public site. Because
> this is a static site, the protection is the GitHub token — anyone without a token can
> open the page but cannot change anything.

---

## Files

```
index.html                 Home
products.html              Catalogue — filter, search, quick view
about.html                 Company story & values
contact.html               Contact details, WhatsApp enquiry form, map
404.html                   Not found

admin/index.html           Admin panel (login + dashboard shell)
data/content.json          ★ All website content (edited by the admin panel)
assets/js/site.js          Loads content.json for the public site
assets/js/main.js          Public site behaviour (order buttons, filters, modal…)
assets/js/admin.js         Admin panel logic + GitHub publishing
assets/css/style.css       Public design system
assets/css/admin.css       Admin design system
assets/img/                Photos, logo, favicon, uploads/
.nojekyll                  Serve files as-is on GitHub Pages
```

### Navigation

* **Desktop header:** Home · Products · Categories ▾ (mega menu of the 12 categories) · About Us ·
  Contact · Order Now.
* **Mobile drawer (burger):** only the **12 categories** (thumbnail + name + one-line description),
  plus an **All Products** button — Home / Products / About / Contact live in the sticky bottom bar.
* **Catalogue page:** opens straight into the toolbar + grid (no page hero); the `<h1>` is screen-reader only so SEO/a11y keep a heading.
* **Catalogue pagination:** 9 products per page with Prev / page numbers / Next. `?page=3`,
  `?cat=380v-hoist` and `?q=hoist` are all supported and shareable.

### Content model (`data/content.json`)

```jsonc
{
  "updated": "2026-12-08",
  "settings": { "whatsapp": "8801…", "phoneDisplay": "+880 …", "email": "…",
                "address": "…", "hours": "…", "facebook": "…", "mapQuery": "…",
                "orderLabel": "Order Now", "priceNote": "Price on request",
                "logo": "assets/img/logo-mark.png", "logoFull": "…", "favicon": "…" },
  "hero":    { "badge": "…", "title": "…", "highlight": "…", "lead": "…",
               "image": "…", "points": ["…"], "stats": [{ "value": "2009", "label": "…" }] },
  "seo":     { "pages": { "home": { "title": "…", "description": "…" } }, "ogImage": "…" },
  "categories": [{ "slug": "380v-hoist", "name": "380V Hoist", "short": "Three-phase electric",
                   "desc": "…", "image": "assets/img/cat-electric-hoist.jpg" }],
  "products":   [{ "id": "…", "name": "…", "category": "380v-hoist", "image": "…",
                   "badge": "In stock", "featured": true, "blurb": "…", "specs": ["…"] }]
}
```

The catalogue currently ships with **12 categories** (380V Hoist, 220V Hoist, Chain Hoist,
Hand Winch Hoist, Hoist Parts, Busbar & Parts, Crane Parts, Motors, Pole & Pile Machine,
Hydraulic Pumps, Air Wrench & Parts, Nuts & Bolts) and **48 products** (4 per category,
6 featured). The header **Categories** menu builds itself from this list — add a category in
the admin panel and it appears in the mega menu, the home page grid, the catalogue filters
and the contact form dropdown automatically.

The admin panel writes this file for you — you rarely need to edit it by hand.

## WhatsApp behaviour

Every element with `data-wa` becomes a `wa.me` link automatically; `data-wa-msg` sets the
pre-filled message. Product buttons generate:

> Assalamu alaikum MKM Trading Company,
> I would like to order: **Wire Rope Electric Hoist**
> Reference: wire-rope-electric-hoist
> Please share the price, availability and delivery details.

The message also carries a **link to the product** (`products.html?product=<id>`), and
opening that link jumps straight to that product's quick-view card — handy when you send
a product to a customer yourself.

The **Order Now** label comes from `settings.orderLabel`, so you can change it to
“অর্ডার করুন” or anything else from the panel.

On phones the site shows a bottom icon menu (Home · Products · About · Contact) plus two
floating icon buttons — WhatsApp and Call — above it.

## Local preview

```bash
python3 -m http.server 8000
# site:  http://localhost:8000
# admin: http://localhost:8000/admin/
```

Use the local server (not double-clicking the file) — the site loads
`data/content.json` with `fetch`, and the admin panel needs `sessionStorage`.

---

© MKM Trading Company. All rights reserved. Photos are illustrative — replace them with
your own product photography from the admin panel whenever it is available.
