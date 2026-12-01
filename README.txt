CHIDIOGO UKWU PORTFOLIO
=======================

FOLDER MAP
  index.html            main page (all styles and scripts inside)
  404.html              page-not-found page
  work/                 four case-study pages (order-flow, search-adoption, customer-retention, vendor-ops)
  images/               every photo in 3 formats (AVIF, WebP, JPEG) and several widths
  optimize-images.mjs   makes those sizes from the master photos (see below)
  package.json          lets you run the script with: npm i  then  npm run images
  og-image.jpg          link-preview picture (WhatsApp, LinkedIn, X)
  favicon.png, apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest
  sitemap.xml, robots.txt

DEPLOY
  Upload the whole folder to Netlify, Vercel, GitHub Pages or cPanel. Keep the structure as it is.
  Add your CV next to index.html, named:  Chidiogo-Ukwu-CV.pdf

BEFORE GOING LIVE
  1. Replace YOURDOMAIN.com in sitemap.xml and robots.txt.
  2. Change og:image / twitter:image from og-image.jpg to the full address
     (https://yourdomain.com/og-image.jpg) in index.html and the four work pages (../og-image.jpg).
  3. Replace the placeholder "Kind words" quotes with real testimonials (search for "placeholder").
  4. Confirm: the $2K bi-monthly figure, Our Haven dates, and the month of the promotion.
  5. Check the photo captions in the gallery (search for "Pyrich Group event").
  6. Contact form: Formspree link is set on the FORM_ENDPOINT line in index.html.

IMAGES
  To add or replace a photo: put a high-quality master (JPEG, widest size) in images/ using the
  same name pattern (for example portrait-880.jpg), then run:
      npm i
      npm run images
  This writes name-{width}.jpg / .webp / .avif for every size. Do not edit the generated files by hand.
  Keep a backup of your original full-size photos: the script re-saves the master files each time it runs.

COLOURS (one palette, defined once at the top of the CSS as variables)
  Light surfaces : --paper, --paper-hi, --tint-peach, --tint-sand, --sage-tint, --tint-moss, --tint-cream
  Dark surfaces  : --teal, --teal-deep, --ink, --ink-deep
  Accent         : --accent (fills), --accent-strong (buttons and text on light), --accent-soft (text on dark),
                   --accent-surface (coral cards that carry dark text)
  Sections blend: each section fades from the previous section's colour to its own (see "section colour
  blending" in the CSS). To change a section's colour, change its --bg value there.
  Every text/background pair passes WCAG AA contrast (checked on desktop and mobile).

SECTION ORDER
  Hero, About, Statement, Results, Selected work, Experience, Education, On the mic, Abuja band,
  In the field (gallery), Kind words, Skills, Chaos board, Contact, footer.
  Light sections come first and dark sections last, so colours flow instead of jumping.
