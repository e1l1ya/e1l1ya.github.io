---
title: "Building a HUD Console That Survives Mobile"
date: 2026-12-18
tags: ["Astro", "Tailwind CSS", "Design Systems"]
summary: "How the tactical console homepage routes four modules around an octagonal core without letting SVG connectors break on small screens."
draft: false
---

The landing view is a single composition: an octagonal core in the middle, four operational modules in the corners, and thin connector traces that make the whole thing read as one instrument.

The hard part is not drawing the lines. It is making sure they disappear cleanly when the layout stops being a grid.

## Start with the layout contract

The desktop stage uses a three-column, three-row CSS grid. The four modules occupy the corners; the hub occupies the center cell. The connector SVG sits behind everything in the same stacking context.

```css
.hud-stage-grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px minmax(0, 1fr);
  grid-template-rows: minmax(250px, 1fr) 270px minmax(250px, 1fr);
  gap: 1.5rem;
}

.hud-connectors {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
```

The SVG uses `preserveAspectRatio="none"` and a fixed viewBox. Because every connector is orthogonal, scaling it with the stage keeps the traces aligned without JavaScript measurement.

## Break the grid deliberately

Below the large breakpoint, the stage becomes a vertical stack. The hub moves to the top, the modules follow in reading order, and the connector layer is removed entirely.

```css
@media (max-width: 1023px) {
  .hud-stage-grid {
    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  .hud-connectors {
    display: none;
  }
}
```

That single decision prevents the most common failure mode: a desktop SVG stretched over a mobile stack, pointing at cards that no longer exist in those positions.

## Let motion stay subtle

The connector traces use a slow dash animation, and hovering a module brightens only its own route. The animation is decorative, so it is disabled under `prefers-reduced-motion`.

> A HUD should feel alive without demanding attention. Motion is a status light, not a fireworks display.

## Keep content outside the chrome

The module titles, summaries, repository rows, and contact channels all come from Markdown files. The component layer only knows how to present a module; it does not own the prose inside it.

That separation makes the homepage easy to update without touching the visual system.
