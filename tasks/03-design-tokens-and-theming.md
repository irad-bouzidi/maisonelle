# 03 — Design Tokens, Typography & Storefront Themes

**Prerequisites:** 01
**Spec refs:** §4 Visual Identity

## Goal

One parent design system (MAISONELLE) with two theme variations, Beauty and Moments. The variations only override color and accent tokens. Layout, typography, navigation and components stay shared.

## Checklist

### Global tokens
- [ ] In `src/app/globals.css`, define CSS variables on `:root` (the Maisonelle default):
  - Colors: `--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-primary`, `--color-primary-contrast`, `--color-accent`
  - Radius, shadow and spacing scale
- [ ] Map these variables into Tailwind (`@theme` in Tailwind v4, or `theme.extend.colors` in v3), e.g. `bg-surface`, `text-primary`, `border-border`.

### Typography (shared)
- [ ] Load the fonts with `next/font` in the root layout:
  - Display / headings: an elegant serif (e.g. *Cormorant Garamond* or *Playfair Display*)
  - Body / UI: a clean sans (e.g. *Inter* or *Jost*)
- [ ] Expose them as `--font-display` and `--font-body`, then define heading and body type scale utilities.

### Storefront themes
- [ ] Theme via a `data-theme` attribute on a storefront wrapper:
  ```css
  [data-theme="beauty"] {
    /* soft ivory, beige, dusty rose: elegant, clean, premium skincare */
    --color-bg: #FAF7F2;      /* ivory */
    --color-surface: #F1E9DF; /* beige */
    --color-primary: #C48B8B; /* dusty rose */
    --color-accent: #D9C3B0;
  }
  [data-theme="moments"] {
    /* soft rose, ivory, muted gold: romantic, warm, handmade */
    --color-bg: #FBF6F3;      /* ivory */
    --color-surface: #F6E4E4; /* soft rose */
    --color-primary: #D49A9A; /* rose */
    --color-accent: #B8975A;  /* muted gold */
  }
  ```
  (These hex values are starting points. Adjust them with the real brand assets and check contrast against WCAG AA.)
- [ ] Optional per-theme personality tokens, e.g. Moments uses a slightly larger radius and an optional handwritten/script accent font for decorative headings only, while Beauty uses sharper and more minimal cards.
- [ ] The `beauty/layout.tsx` and `moments/layout.tsx` wrappers (tasks 09 and 10) set `data-theme`. The header and footer stay on the shared brand look so they are consistent everywhere.

### UI primitives
- [ ] Build `src/components/ui/`: `Button` (primary/secondary/ghost), `Input`, `Textarea`, `Select`, `Badge`, `Container`, `SectionHeading`, `Price`, all driven by the tokens so they re-skin automatically per theme.

### Logo
- [ ] Add the main MAISONELLE logo (SVG) to `public/`, plus a `Logo` component. One logo is shared by all sections.

## Acceptance criteria

- The same `Button` component renders in dusty rose under `/beauty` and rose/gold under `/moments` with no code fork.
- The fonts load through `next/font`, so there is no layout shift and no external font request at runtime.
- Text and background color pairs pass WCAG AA contrast.
