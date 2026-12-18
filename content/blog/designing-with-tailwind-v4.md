---
title: "Designing Tokens First with Tailwind CSS v4"
date: 2026-12-12
tags: ["Tailwind CSS", "Design Systems", "CSS"]
summary: "A CSS-first workflow for turning a visual language into semantic tokens, component primitives, and predictable states."
draft: false
---

Tailwind CSS v4 moves theme configuration into CSS. That is a small syntax change with a large design-system benefit: tokens, base styles, component rules, and motion live in one place.

## Define the visual language

The HUD palette starts with two near-black greens, two phosphor accents, and a small set of semantic status colors.

```css
@import "tailwindcss";

@theme {
  --color-hud-bg: #050a06;
  --color-hud-panel: #08110a;
  --color-hud-line: #1a3522;
  --color-hud-lime: #8df33b;
  --color-hud-green: #55c428;
  --color-hud-mint: #c8ff9b;
  --color-hud-text: #d9f2c9;
  --color-hud-muted: #7da27b;
  --font-display: "Chakra Petch", "Arial Narrow", sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
}
```

Those tokens immediately become utilities such as `bg-hud-panel`, `text-hud-lime`, `border-hud-line`, and `font-display`.

## Build primitives, not one-off cards

The chamfered panel is a primitive. It owns the clipped silhouette, the thin luminous edge, the inner surface, and the hover state. Pages compose it instead of re-creating the effect.

```html
<section class="hud-panel-shell group">
  <div class="hud-panel-inner p-6">
    <slot />
  </div>
</section>
```

When the panel changes, every module, project card, and contact card changes with it.

## Keep states explicit

Interactive elements need visible hover, focus, active, and disabled states. For the tag rail, `aria-pressed` drives the active treatment so the visual state and the semantic state cannot drift apart.

```ts
const isActive = tag === activeTag;
button.classList.toggle("is-active", isActive);
button.setAttribute("aria-pressed", String(isActive));
```

## Prefer a small token surface

A tactical interface can become noisy quickly. A tight token set forces consistency: one lime accent, one panel surface, one muted text color, one line color. The visual hierarchy comes from spacing, scale, and contrast instead of a new color for every component.
