# e1l1ya

A personal blog about code, systems, design, and building things on the web. It is a static Astro site with a build-time SVG radar homepage, deployed to GitHub Pages at [e1l1ya.github.io](https://e1l1ya.github.io).

## What this blog covers

- **Engineering** — implementation notes, architecture, and lessons from building software.
- **Design** — interface details, visual systems, and interaction design.
- **Notes** — short observations, reading notes, and working ideas.
- **Tools** — small utilities, workflows, and the tools used to make things.

This is a personal writing site, not a product or service. It has no accounts, comments, analytics, or backend. Drafts are hidden from production builds.

## Run locally

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Astro. To check the production build:

```bash
npm run build
npm run preview
```

## Write a post

Create a Markdown or MDX file in `src/content/posts/`, for example `src/content/posts/my-new-post.mdx`:

```mdx
---
title: "My New Post"
date: 2026-12-18
tags: ["Astro", "Writing"]
category: "Notes"
description: "One sentence that explains what this post is about."
draft: false
---

Write the post here.
```

`draft: true` keeps a post out of production builds. The filename becomes the URL slug: `/posts/my-new-post/`.

## Customize the radar

Edit `site.config.ts`. It controls:

- site title, description, tagline, author, and URL
- theme colors used by Tailwind and the radar SVG
- category order, names, slugs, and descriptions
- navigation tabs, quick links, social links, and project cards
- side-arc icons on the radar
- which stats appear in the bottom-right row
- the radar legend and maximum curved lines per category connection

Post counts, tag counts, word counts, radar strips, and category connections are generated from the posts at build time.

## Deploy

The repository is intended for `e1l1ya/e1l1ya.github.io`. The workflow in `.github/workflows/deploy.yml` builds the site on pushes to `main` or `master` and deploys it with GitHub Actions.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. No base path is needed because this is a user site at the domain root.

## License

MIT. See [LICENSE](./LICENSE).
