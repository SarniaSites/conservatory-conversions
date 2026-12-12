# Conservatory Conversions — website

One-page draft site in plain HTML, Tailwind CSS v3 (compiled and committed) and a small vanilla JS file. No frameworks, no CDNs, all paths relative.

## Folder layout

```
index.html            the site (hero, the roof, before and after, inside, quote form)
thanks.html           shown after the form is sent (noindex)
404.html              page-not-found (noindex)
assets/css/styles.css compiled Tailwind (do not edit by hand)
assets/js/main.js     header shadow, reveals, sticky mobile bar, lightbox, form checks
assets/fonts/         self-hosted woff2 files + OFL licences
images/brand/         mark.webp/png (cropped from the Facebook logo), mark.svg (simplified redraw for the favicon)
images/work/          job photos, each as name.webp (~1600px) and name-sm.webp (~800px)
images/               favicons, og-image.jpg (1200x630 share card), site.webmanifest
src/input.css         Tailwind source + custom CSS
tailwind.config.js    brand colours (named by role, with where each was sampled) and fonts
sitemap.xml, robots.txt
_fb-pack/             the Facebook research pack (not published: underscore folders are skipped by Pages)
_shots/               screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| ink | `#1c162d` | text, dark sections, footer (logo background) |
| ink-soft | `#4a4560` | secondary text |
| brand | `#088ac8` | "Conservatory" on dark grounds (logo lettering) |
| brand-deep | `#175787` | "Conservatory" in the header, links (logo glazing) |
| action | `#c93a00` | quote buttons only (logo orange `#fb4703`, darkened for contrast) |
| action-bright | `#fb4703` | thin rules, focus rings, "Conversions" on dark |
| surface | `#f6f3ee` | warm off-white page background |
| surface-2 | `#e8edf2` | alternate sections, form panel (banner sky) |

Fonts: **Saira Condensed** 700/800 for headings (close to the chunky condensed lettering in the logo) and **Libre Franklin Variable** for body text. Both OFL, from @fontsource.

Logo: the Facebook logo is 1024px, so it is used as-is (circular crop) in the header and footer. `images/brand/mark.svg` / `favicon.svg` is a simplified redraw of the same mark for small sizes only.

## Editing

- **Text:** edit `index.html` (and `thanks.html` / `404.html`).
- **Colours / fonts:** edit `tailwind.config.js`, then `npm install && npm run build`.
- **Adding a work photo:** save `name.webp` (~1600px wide) and `name-sm.webp` (~800px) in `images/work/`, then copy one of the `<button class="photo" data-lightbox="...">` blocks. Buttons with the same `data-lightbox` value form one lightbox group (arrows / swipe move between them); `data-caption` is the caption.
- **Before and after:** each project in `#work` is a pair of photo buttons tagged Before / After. The pack's pairs were shot from different angles, so they sit side by side rather than in a drag slider. If the client has matching-angle pairs, a slider would work well.
- **Hours / address:** the pack had none, so there are none on the site. Add them to the contact section when the client confirms them.

## Going live — checklist

- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg). Note they already link to conservatoryconversions.co.uk on Facebook; check who owns it
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap, robots, `_next`
- [ ] Switch the form from the team's email to the client's and activate FormSubmit (check the photo attachment arrives)
- [ ] **Add a phone number, email and (if they want) WhatsApp**: the Facebook pack had none, so the site has no tap-to-call yet. Add a Call button to the header, hero, sticky bar and contact section
- [ ] Confirm the area they cover (the site says Guernsey, from where the studio found them; the pack itself does not say)
- [ ] Get the client to sign off the services wording and the form's service options
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

### Assumptions and things left out

- "Guernsey" is assumed from where the page was found; the pack never names a place.
- Their promo graphics say "25 years experience" and "Don't delay, convert today!". Neither is used: the first is a claim to confirm with the owner, the second is a rhyme.
- Two promo graphics (img-003, img-004) are collages with text, so they are not used as photos.
- No reviews, hours, prices or address were in the pack, so there is no testimonials, hours, prices, map or FAQ section.

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
