---
title: "Shipping Static Sites with GitHub Pages"
date: 2026-12-05
tags: ["GitHub Pages", "Astro", "Static Sites"]
summary: "A reliable build-and-deploy loop for an Astro site at a root GitHub Pages URL."
draft: false
---

For a user site at `https://e1l1ya.github.io`, the base path is `/`. That removes a whole class of asset-prefix bugs: links can be root-relative, and the build output can be uploaded as-is.

## The workflow

The deployment job needs three permissions and two jobs: build the artifact, then deploy it through GitHub Pages.

```yaml
permissions:
  contents: read
  pages: write
  id-token: write

steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-node@v4
    with:
      node-version: 24
      cache: npm
  - run: npm ci
  - run: npm run build
  - uses: actions/upload-pages-artifact@v3
    with:
      path: ./dist
  - uses: actions/deploy-pages@v4
```

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Make the build honest

Run type checking before the production build:

```json
{
  "scripts": {
    "build": "astro check && astro build"
  }
}
```

If the build passes locally, the same command should pass in CI. Keep environment-specific data optional so a rate-limited API never blocks a deploy.

## Handle external data gracefully

Repository stars and forks are useful, but they should not be a hard dependency. The build attempts a short GitHub API request, enriches matching repositories when it succeeds, and falls back to local Markdown and JSON data when it does not.

```ts
const response = await fetch(url, {
  headers,
  signal: AbortSignal.timeout(3500),
});

if (!response.ok) {
  return localProjects;
}
```

That is the difference between a demo and a deployable site: the happy path is fast, and the unhappy path still ships.
