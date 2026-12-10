# Horizon – A Modern SkinKit Website Theme

A self-contained, responsive frontend theme developed as part of my Frontend Internship at Hashi Tech. **Horizon** brings a warm, elegant visual identity to websites through carefully designed layouts, typography, colors, and reusable components.

Built using standard HTML5, CSS3, and vanilla JavaScript, Horizon is designed to work without frameworks, build tools, or additional dependencies. Its shared SkinKit component classes allow the visual theme to change without rewriting the website's semantic HTML.

---

## Project Overview

- **Theme Name:** Horizon
- **Category:** Frontend Website Theme
- **Technology:** HTML5, CSS3, Vanilla JavaScript
- **Architecture:** Self-contained SkinKit theme
- **Build Tools:** Not required
- **Responsive Design:** Desktop, tablet, and mobile
- **Appearance:** Light and dark modes

## Package Structure

The Horizon theme follows a modular folder structure. Each file has a specific responsibility, making the theme easy to maintain and customize.

```text
horizon-skinkit/
├── AGENT.md              # AI agent editing guidelines
├── README.md             # Theme documentation
├── manifest.json         # Theme metadata and configuration
├── sample.html           # Complete theme preview
├── assets/
│   └── favicon.svg       # Theme favicon
├── css/
│   └── horizon.css       # Main theme stylesheet
└── js/
    └── horizon.js        # Theme interactions
```

## Quick Start

### 1. Download or Clone the Project

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd YOUR_REPOSITORY_NAME
```

### 2. Preview the Theme Locally

No npm installation or build process is required.

Open the `horizon-skinkit` folder in Visual Studio Code.

You can preview the theme using VS Code Live Server or Python's built-in server:

```bash
python -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000/sample.html
```

### 3. Integrate Horizon into Your Website

1. Copy the `css/`, `js/`, and `assets/` folders into your website.
2. Add the Horizon stylesheet inside your HTML `<head>` section.
3. Include the optional JavaScript file before the closing `</body>` tag.
4. Use the shared SkinKit component classes to create your page content.

Example:

```html
<!DOCTYPE html>
<html lang="en" data-sk-mode="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <link rel="stylesheet" href="css/horizon.css">
    <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">

    <title>Horizon Theme</title>
</head>
<body>

    <!-- Add your website content here -->

    <script src="js/horizon.js" defer></script>
</body>
</html>
```

---

## Theme Features

- **Modern Visual Design:** A warm, premium visual style with carefully balanced typography and spacing.
- **Responsive Layout:** Adaptable layouts for desktop, tablet, and mobile devices.
- **Light and Dark Modes:** Two visual modes with an optional theme toggle.
- **Reusable Components:** Shared SkinKit classes for consistent website elements.
- **Interactive Elements:** Vanilla JavaScript enhancements.
- **Accessible Design:** Semantic HTML, keyboard navigation, and visible focus indicators.
- **Reduced Motion Support:** Respects the user's reduced-motion preference.
- **Zero Build Dependencies:** Works directly with HTML, CSS, and JavaScript.

## Shared Component Architecture

Horizon uses reusable component classes to maintain consistency throughout the website.

| Component | Shared Classes |
|---|---|
| Navigation | `.nav`, `.brand`, `.nav-links`, `.nav-actions` |
| Hero | `.hero`, `.hero-inner`, `.hero-title`, `.hero-sub`, `.hero-cta` |
| Buttons | `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-sm` |
| Cards | `.card`, `.card-media`, `.card-body`, `.card-title`, `.card-desc` |
| Testimonials | `.testimonial`, `.ts-body`, `.ts-text`, `.ts-author` |
| Forms | `.field`, `.field-label`, `.input`, `.select` |
| Listings | `.listing`, `.listing-row`, `.listing-thumb`, `.listing-body` |
| Footer | `.footer`, `.footer-grid`, `.footer-brand`, `.footer-col` |

These shared classes help keep the HTML structure reusable across compatible SkinKit themes.

## Light and Dark Modes

Horizon supports both light and dark visual appearances.

The initial appearance can be selected using the `data-sk-mode` attribute on the `<html>` element.

```html
<html lang="en" data-sk-mode="light">
```

Or:

```html
<html lang="en" data-sk-mode="dark">
```

The theme's optional mode toggle can remember the selected appearance using browser local storage.

## Customization Guide

You can customize Horizon according to your website requirements.

1. **Colors and Styling:** Edit `css/horizon.css`.
2. **Interactions:** Modify `js/horizon.js`.
3. **Page Content:** Update `sample.html`.
4. **Theme Information:** Update `manifest.json`.
5. **Editing Guidelines:** Refer to `AGENT.md`.

Keep the shared SkinKit component class names unchanged when making visual modifications.

## Development Guidelines

When modifying or extending the Horizon theme:

1. Read `AGENT.md` and `README.md` before making changes.
2. Preserve the existing shared component classes.
3. Maintain responsive behavior across screen sizes.
4. Verify both light and dark appearances.
5. Check keyboard accessibility and focus indicators.
6. Respect `prefers-reduced-motion`.
7. Ensure all CSS, JavaScript, and asset paths work correctly.
8. Update the theme documentation and manifest whenever necessary.

## Technologies Used

- HTML5 – Semantic website structure.
- CSS3 – Styling, layouts, animations, and responsive design.
- Vanilla JavaScript – Theme interactions and enhancements.
- SVG – Scalable theme assets.

## Project Objective

The objective of Horizon is to create a reusable, responsive, and easy-to-integrate website theme that provides a consistent visual experience while keeping the underlying HTML structure simple and maintainable.

---

**Developed during the Frontend Internship at Hashi Tech.**

**Project:** Horizon – SkinKit Theme  
**Focus:** Frontend Development | Responsive Design | UI Styling | Reusable Components
