# Aura

A small, dependency-free website theme: one stylesheet, one optional script, plain HTML.
No build step. Open `index.html` in a browser and it works.

```
my-project/
  index.html          Landing page (agency / studio)
  sample.html         Complete reference page: every colour, button and component
  css/
    aura.css          The core theme design system
  js/
    aura.js           Optional micro-interactions and light / dark mode toggle
  assets/
    favicon.svg       Vector brand mark
    images/           Photographs used by index.html and sample.html
  README.md           This file
  AGENT.md            Instructions for an AI assistant working on this theme
```

## Quickstart

1. Open `index.html` directly, or serve the folder: `npx serve .` or `python3 -m http.server`.
2. Edit the text in `index.html`. Each section is marked with a comment (`<!-- 1. Hero -->`, ...).
3. Need a new block? Open `sample.html`, find it, copy its markup.
4. Publish by uploading the whole folder to any static host.

A new page needs only this in the `<head>`, plus the script before `</body>`:

```html
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/aura.css">
...
<script src="js/aura.js" defer></script>
```

Copy the small inline `<script>` from the top of `index.html` too: it picks light or dark
before the page paints, so there is no flash.

## Colours

| Name   | Value     | Used for                                         |
| ------ | --------- | ------------------------------------------------ |
| Pine   | `#12302B` | Dark sections, footer, the "ink" button          |
| Bone   | `#F3F0E7` | Page background in light mode                    |
| Citron | `#D6EE4B` | Primary button, highlights, focus glow           |
| Ember  | `#F2552C` | Small accents: eyebrow dot, numbers, link underline |

To rebrand, change the variables at the top of `css/aura.css` (section `1. TOKENS`).
Light mode lives in `:root`, dark mode in `html[data-theme="dark"]`.

## Buttons

```html
<a class="btn" href="#">Primary</a>              <!-- citron, fills with pine on hover -->
<a class="btn btn--ink" href="#">Ink</a>         <!-- pine, fills with ember -->
<a class="btn btn--ember" href="#">Ember</a>     <!-- ember, fills with citron -->
<a class="btn btn--ghost" href="#">Ghost</a>     <!-- outline, fills with ink -->
<a class="btn-link" href="#">Text link →</a>
```

Sizes: `btn--sm`, `btn--lg`. Full width: `btn--block`. Add the arrow by placing a
`<span class="btn__icon">` with an SVG inside the button (see `sample.html`).

## Light and dark mode

Any element with `data-theme-toggle` switches the mode. The choice is saved in the
visitor's browser; until they choose, the page follows their system setting.
From your own script: `Aura.setTheme("dark")`, `Aura.getTheme()`.

## What the script adds

| Markup              | Effect                                             |
| ------------------- | -------------------------------------------------- |
| `data-theme-toggle` | Light / dark switch                                |
| `data-nav`          | Navigation background on scroll, mobile menu, active link |
| `class="reveal"`    | Element fades up when scrolled into view           |
| `data-count="2000"` | Number counts up once when scrolled into view      |
| `data-year`         | Current year                                       |

Without `aura.js` the page still shows everything; only the mode toggle, the mobile
menu and the motion are lost. Motion animations play even when the visitor's system
prefers reduced motion.

## Before you publish

- Replace `hello@example.com` and the phone number in the footer of both pages.
- Replace the photographs in `assets/images/` with your own (keep the file names, or
  update the `src` values). Keep `width` and `height` on each `<img>`.
- The form on `sample.html` is a styling sample and sends nothing.

## Credits

Landing page copy adapted from the Nova template by WebScale. Design direction follows
the Taste Skill rules: plain copy, one design system, one section per screen, equal
left and right edges. Fonts: Bricolage Grotesque and Instrument Sans (Google Fonts, OFL).
