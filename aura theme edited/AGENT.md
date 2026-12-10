# AGENT.md — working on the Aura theme

Instructions for an LLM / AI pair working in this folder. Read this file fully before
editing. `sample.html` is the source of truth for markup; `css/aura.css` for styling.

## What this is

A static theme. Plain HTML, one stylesheet (`css/aura.css`), one optional script
(`js/aura.js`). No framework, no bundler, no package manager.

## Hard rules

1. Keep the folder format exactly: `index.html`, `sample.html`, `css/aura.css`,
   `js/aura.js`, `assets/`, `README.md`, `AGENT.md`. New pages go next to `index.html`.
   Do not add a second stylesheet, a CSS framework, or a JS library.
2. Never hard-code a colour, font or radius in HTML or in new CSS. Use the tokens
   (`var(--aura-*)`). If a value is missing, add a token in section 1 of `aura.css`,
   with a dark-mode value where it is a role.
3. Reuse existing classes before writing new CSS. Check `sample.html` first.
4. Every section is `<section class="section ..."><div class="container">...</div></section>`.
   Content never touches the viewport edge and never leaves `.container`.
5. Both modes must work. After any change, check light and dark.
6. The page must stay readable with `js/aura.js` removed.

## Design rules (Taste Skill)

- Plain copy. Short sentences, no hype words, no invented statistics or client names.
- One design system: the same type scale, radii, spacing and four colours everywhere.
- One section per screen on desktop: add `section--screen`; do not stack two ideas in it.
- Equal left and right edges: only `.container` sets horizontal padding.
- Real photographs in `.frame` or `.project`; no stock illustrations, no emoji as icons.
- One primary (`.btn`) per screen. Secondary actions use `btn--ghost` or `.btn-link`.
- Motion is quiet: `enter` + `unveil` once in the hero, `reveal` on scroll, `data-count`
  on numbers. No carousels, no auto-playing content, no parallax, no WebGL.
- The page ends with the single-screen `footer.closing`.

## Tokens

| Token | Role |
| --- | --- |
| `--aura-pine` `#12302B`, `--aura-bone` `#F3F0E7`, `--aura-citron` `#D6EE4B`, `--aura-ember` `#F2552C` | Fixed brand colours |
| `--aura-bg`, `--aura-surface`, `--aura-surface-2` | Backgrounds (flip in dark mode) |
| `--aura-ink`, `--aura-ink-soft` | Text and muted text (flip) |
| `--aura-line`, `--aura-line-strong` | Borders (flip) |
| `--aura-accent-text` | Ember that is safe for small text (flip) |
| `--aura-font-display`, `--aura-font-body` | Bricolage Grotesque, Instrument Sans |
| `--aura-h1` ... `--aura-h4`, `--aura-text-*` | Type scale |
| `--aura-radius-sm`, `--aura-radius`, `--aura-radius-lg`, `--aura-radius-pill` | Corners |
| `--aura-gutter`, `--aura-max`, `--aura-nav-h` | Page padding, content width, nav height |
| `--aura-ease`, `--aura-dur` | Motion |

Contrast notes: text on citron and on ember is always `#10231F`. Never put white or
bone text on citron or ember. Raw `--aura-ember` is for shapes and large numbers; for
small text use `--aura-accent-text`.

## Class map

- Layout: `container`, `section` (+ `section--screen`, `section--surface`, `section--pine`),
  `section-head`, `split` (+ `split--even`, `split--aside`), `grid` (+ `grid--2|3|4`),
  `stack` (+ `stack--lg`), `cluster`, `divider`
- Text: `h1`-`h4` (also as classes), `lead`, `muted`, `small`, `eyebrow`, `mark`
- Buttons: `btn` (+ `btn--ink`, `btn--ember`, `btn--ghost`, `btn--sm`, `btn--lg`,
  `btn--block`), `btn__icon`, `btn-link`, `icon-btn`
- Navigation: `nav` with `data-nav`, `nav__inner`, `brand`, `nav__links`, `nav__actions`,
  `nav__cta`, `nav__burger` with `data-nav-toggle`, `nav__panel`, `theme-toggle` with
  `data-theme-toggle`
- Hero: `hero`, `hero__copy`, `hero__media`, `hero__frame`, `hero__chip`, `hero__ring`, `trusted`
- Components: `stats` / `stat`, `card` (+ `card--hover`, `card--citron`, `card--pine`),
  `project`, `services` / `service`, `frame`, `avatars` / `avatar`, `arrow-list`,
  `accordion` (native `<details name="...">`), `quote`, `badge`
- Forms: `field`, `input`, `textarea`, `select`, `check`, `field__hint`
- Footer: `closing`, `closing__inner`, `closing__cta`, `closing__bar`, `closing__word`
- Motion: `enter`, `unveil`, `reveal` (+ inline `--reveal-delay: 0.1s`), `data-count`

## Recipes

**Add a section**: copy the skeleton from "06 Layout" in `sample.html`, give it an `id`,
add a link to it in both `.nav__links` and `.nav__panel` (they must list the same links).
Alternate section looks so two neighbours are never the same.

**Add a page**: copy `index.html`, keep the whole `<head>` (including the inline theme
script), the `<header class="nav">`, the `<footer class="closing">` and the
`<script src="js/aura.js" defer>`. Replace only what is inside `<main>`. Set a unique
`<title>` and meta description.

**Rebrand**: edit only section `1. TOKENS` in `aura.css`, then `assets/favicon.svg` and
the inline `.brand__mark` SVG. Re-check text contrast on the primary button.

**Images**: `.webp`, at most about 1200px wide, with `width`, `height` and a real `alt`.
The first image on a page gets `fetchpriority="high"`; all others `loading="lazy"`.

## Do not

- Use inline `style` for colours or fonts (spacing variables such as
  `--reveal-delay` or `--cluster-gap` are fine).
- Add a `-webkit-` duplicate of a property that already exists unprefixed.
- Hide content behind hover only; everything must work by keyboard and touch.
- Change class names used by `aura.js`: `is-open`, `is-scrolled`, `is-visible`, `js`.
- Wire the sample form to a made-up endpoint. Ask the owner which form service to use.

## Checking your work

Open the page at 1440, 1024, 768 and 390 px wide, in light and dark mode, and confirm:
no horizontal scroll, the nav never covers a heading after an anchor jump, each desktop
section fits one screen, focus rings are visible, and the mobile menu opens and closes.
