# AURA by VYNC

Open the whole folder, never a single file. Easiest: VS Code + the "Live Server" extension, then right-click index.html > Open with Live Server.

## Add or change products (no coding needed)
Open **catalog.js**. Each row is one product line: name, category, icon, who it is for (m men, w women, k kids, e everyone), sizes, designable or not, description, status, price, link.
- status `live` = can be ordered, `pre` = pre-order on WhatsApp, `soon` = waitlist. New clothing, shoes and bags start as `soon`. Change it to `pre` when you are ready to take orders.
- price: rupees. Leave out for "Price on WhatsApp".
- photo: add `img:'assets/your-photo.jpg'` to an item in the code at the bottom, or replace the placeholder later.

## Pages
- index (home), shop (search, filters, departments, categories), product (one template for every product)
- characters (the crests), how (how it works), bulk (bulk and team orders), studio (design a keychain, connected to Supabase)
- track, policies, profile (public page opened by scanning a QR), admin

## Shared files
- chrome.css / chrome.js: sidebar, search, bag, theme switch (every page except profile and admin)
- site.css / site.js: styles and effects. mall.js: draws shop, product and home sections from catalog.js
- theme-old.css: gold look and light/dark theme for studio, track, policies, profile, admin
- assets/: crest images and share image. build.py regenerates the static pages (optional, needs Python).

Keep every file in the same folder when you upload.
