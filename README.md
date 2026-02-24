# Happy Dog Bites — Landing Page (Shopify-style sections)

A modular, section-based landing page that mirrors **Shopify theme section architecture** and **SaaS page-builder** patterns. Content is driven by a single config file; sections can be reordered or updated without touching component code.

---

## What I built

- **Feature highlights section** — Hero-style block with a two-line heading, four feature blocks (Real Food, Premium Ingredient, Made Fresh, Vet Developed) with icons, a central product image, CTA button, 30-day guarantee with icon, and payment methods.
- **Split image/text sections** — Three content blocks with title, description, optional stats (e.g. 97%, 84%, 92%), CTA, and image. One section uses a “muted” style (softer background and typography) and includes a “Key Points” list; another uses an animated GIF with a fallback if the asset fails to load.
- **Config-driven layout** — All copy, images, and section order live in `sectionsConfig.js`. No section content is hard-coded in components.

---

## Run the project

```bash
npm install
npm run dev
```

Open **http://localhost:5173**.

**Production build:**

```bash
npm run build
npm run preview
```

Output is in `dist/`.

---

## Tech stack

| Area | Choice | Why |
|------|--------|-----|
| Framework | React 18 + Vite | Fast dev experience, simple component model. |
| Styling | Tailwind CSS | Utility-first, responsive breakpoints, no custom CSS files. |
| Structure | Config-driven sections | Mirrors Shopify/CMS: change content and order in one place. |

Semantic HTML (`<section>`, `<article>`, `<h2>`/`<h3>`, `aria-labelledby`) is used for accessibility and clarity.

---

## Code structure

```
src/
  App.jsx                    # Renders sections from config via SectionRenderer
  main.jsx
  index.css                   # Tailwind entry
  config/
    sectionsConfig.js         # Section order + all section props (title, copy, images, etc.)
  components/
    sections/
      FeatureHighlightsSection.jsx   # Hero + features + CTA + guarantee + payment
      SplitImageTextSection.jsx       # Two-column split with optional stats, image, CTA
    icons.jsx                  # Icon set for feature blocks (Real Food, Premium, etc.)
public/
  main-meal-bowl.png, dog-food-bag.png, prebiotics-kibble.png, dogs-eating.gif, payment-methods.svg
```

- **`sectionsConfig.js`** — Single source of truth for section order and content. Each item has `type` (e.g. `featureHighlights`, `split`) and `props` (title, description, features, image, ctaButton, etc.). Adding or reordering sections is done here only.
- **`App.jsx`** — Imports the section components and the config, maps over `sections`, and renders `<SectionRenderer type={...} props={...} />`. The switch in `SectionRenderer` maps `type` to the correct component and spreads `props`.
- **Section components** — Receive all content via props (no hard-coded copy). They handle layout, responsive behavior, and optional features (e.g. stats, reverse column order, muted style, image fallback).

---

## Detailed code explanation

### 1. Config-driven sections (Shopify-style)

Sections are defined in **`src/config/sectionsConfig.js`** as an array of `{ type, props }`. For example:

```js
{ type: 'featureHighlights', props: { title: '...', subtitle: '...', features: [...], ctaButton: {...}, ... } }
{ type: 'split', props: { title: '...', description: '...', image: {...}, stats: [...], reverse: true, muted: true } }
```

This matches how Shopify theme sections work: settings (title, blocks, images) are stored as data and passed into the section component. In this project, “settings” are the `props` object. Changing copy, images, or section order is a config edit only; no component JSX needs to change.

### 2. FeatureHighlightsSection

- **Layout:** Centered heading (title + optional subtitle), then a three-column grid (two feature columns and a central image). Below that, a CTA button and a row with guarantee text (with icon) and payment methods.
- **Content from props:** `title`, `subtitle`, `features[]` (each with `icon`, `iconBg`, `label`, `description`), `centerImageSrc`, `ctaButton`, `paymentInfo` (e.g. `guaranteeText`, payment logos or image).
- **Icons:** Feature icons are resolved by name (e.g. `realFood`, `premiumIngredient`) via `getIcon()` in `icons.jsx`, so the config only references strings.
- **Guarantee + payment:** Guarantee text and payment strip are kept on one line and sized to align with the CTA (smaller text, constrained width so the block doesn’t stretch past the button).

### 3. SplitImageTextSection

- **Layout:** Two-column grid (text left or right via `reverse`). Text block: title, description, optional “Key Points” heading and stats list (percentage + text per item), and CTA. Image in the other column.
- **Content from props:** `title`, `description`, `image` (`src`, `alt`, optional `fallbackSrc`), `stats[]`, `ctaButton`, `reverse`, `grayBackground`, `muted`.
- **Image fallback:** If `image.fallbackSrc` is set and the main `src` fails to load (e.g. missing or broken GIF), the component uses `onError` and React state to switch the `<img src>` to `fallbackSrc` so the section still shows a valid image instead of a broken one.
- **GIF handling:** When the image URL ends in `.gif`, the image uses `loading="eager"` so the full GIF is requested and can animate; other images use `loading="lazy"`.
- **Muted variant:** When `muted: true` (used on the nutrition section), the section uses a lighter background (`bg-gray-50`), smaller and softer typography (e.g. `text-sm` for description and stat text, `text-xs` for “Key Points”), and gray tones for body copy. The percentages and CTA button stay orange for brand consistency.

### 4. Responsive design

- Tailwind breakpoints (`md:`, `lg:`) control grid columns, padding, and font sizes. For example, the feature grid is one column on small screens and three on large; split sections stack on mobile and sit side-by-side on desktop.
- Max widths (`max-w-5xl`, `max-w-6xl`, `max-w-lg`) keep content readable and the layout aligned.

### 5. UX and accessibility

- **Hierarchy:** One main heading per section (`h2`), subheadings where needed (`h3` for “Key Points”), and a single primary CTA style (orange, rounded) so the flow is clear.
- **Trust before CTA:** Features and stats (e.g. 97%, 84%, 92%) appear before the main button so value and proof are visible first.
- **Interaction:** Buttons use hover (darker color, shadow) and `focus:ring` for keyboard users.
- **Semantic HTML and ARIA:** Sections use `<section>` and `aria-labelledby` where appropriate; images have `alt` text.

### 6. Assets

- Images and GIF are in `public/` and referenced by path (e.g. `/dog-food-bag.png`, `/dogs-eating.gif`). The config uses these paths so swapping assets is a config or file change only.

---

## File structure (overview)

| File | Role |
|------|------|
| `App.jsx` | Section renderer: maps config → components, renders `<main>` with sections in order. |
| `sectionsConfig.js` | Section order and all props (copy, images, features, stats, CTAs). |
| `FeatureHighlightsSection.jsx` | Hero section: heading, feature grid, center image, CTA, guarantee, payment. |
| `SplitImageTextSection.jsx` | Two-column section: title, description, optional stats, CTA, image (with optional fallback). |
| `icons.jsx` | Icon components keyed by name for use in feature blocks. |

---

## How this reflects Customer Success workflows

- **Sections are reusable and configurable** — Similar to how merchants use page builders: content and order live in config, so copy and layout changes don’t require code. Support or success can guide merchants to the right settings instead of developer tickets.
- **Clear structure makes it easy to debug UI issues or update content** — One config file and predictable props mean “change the headline” or “fix the CTA” is a single place to look. Fewer back-and-forths and faster resolution.
- **Image fallback and defensive UI patterns reflect real-world support scenarios** — When an asset is missing or broken (e.g. GIF not uploaded), the section shows a fallback instead of a broken image. That reduces support tickets and keeps the page usable while content is fixed.

---

## Summary

The project demonstrates a **Shopify-style, config-driven section architecture**: content and section order live in one config file, and components are generic and prop-driven. Implementation details include image fallback for robustness, eager loading for GIFs, a muted visual variant for one section, and responsive, accessible layout and interaction. This structure is easy to extend (new section types in the renderer and config) and to hand off to a CMS or theme editor that would populate the same `type` and `props` shape.
