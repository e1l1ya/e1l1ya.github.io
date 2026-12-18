# e1l1ya — Personal HUD Console

A static personal website for **e1l1ya**, built with **Astro**, **Tailwind CSS v4**, and Markdown content. It deploys to GitHub Pages at [https://e1l1ya.github.io](https://e1l1ya.github.io) with no server runtime.

The landing view is a tactical HUD console: an octagonal core in the center, four quadrant modules (Blog, Projects, Contact, About), animated connector traces, radar-grid background, chamfered panels, corner brackets, and edge telemetry.

## Stack

- **Astro 7** for static pages, Markdown rendering, and syntax highlighting
- **Tailwind CSS v4** with CSS-first design tokens in `src/styles/global.css`
- **Astro content collections** for Markdown in `content/`
- **Build-time GitHub API enrichment** for repository metadata, with local fallback
- **GitHub Actions + GitHub Pages** for deployment at the root path `/`
- **Tailwind design-system skill** installed at `.agents/skills/tailwind-design-system`

## Project structure

```text
content/
  about.md                 About Me page (frontmatter + Markdown body)
  contact.md               Contact Me page and social handles
  projects.md              Curated repository list + Markdown notes
  blog.md                  Blog archive intro
  blog/*.md                Blog posts
data/
  projects.json            Optional local fallback/override metadata for repos
src/
  components/              HUD chrome, core, modules, icons, post cards
  layouts/BaseLayout.astro Shared head, header, footer, HUD frame
  lib/                     Posts, tags, projects/GitHub, contact helpers
  pages/                   Home, blog, projects, contact, about, tags, 404
  styles/global.css        Tailwind v4 tokens and HUD component system
public/
  favicon.svg, og-default.*, .nojekyll, robots.txt
.github/workflows/deploy.yml
```

## Run locally

Requires **Node.js 22.23.4 or newer** (the workflow uses Node 24).

```bash
npm install
npm run dev
```

Open the local URL printed by Astro. To verify the production build:

```bash
npm run build
npm run preview
```

`npm run build` runs `astro check` first, then builds the static site into `dist/`.

### Proxy fallback

If direct internet access fails while installing packages or enriching GitHub data, route traffic through the local proxy at `127.0.0.1:10808`.

PowerShell:

```powershell
$env:HTTP_PROXY = "http://127.0.0.1:10808"
$env:HTTPS_PROXY = "http://127.0.0.1:10808"
$env:ALL_PROXY = "socks5h://127.0.0.1:10808"
npm install
```

Bash:

```bash
export HTTP_PROXY="http://127.0.0.1:10808"
export HTTPS_PROXY="http://127.0.0.1:10808"
export ALL_PROXY="socks5h://127.0.0.1:10808"
npm install
```

The site build itself does not need the network: GitHub enrichment is optional and falls back to local data. To skip the GitHub request explicitly:

```powershell
$env:GITHUB_ENRICH = "false"
npm run build
```

Set `GITHUB_TOKEN` to raise the GitHub API rate limit:

```powershell
$env:GITHUB_TOKEN = "ghp_..."
npm run build
```

## Add a new blog post

Create a Markdown file in `content/blog/`, for example `content/blog/my-new-post.md`:

```md
---
title: "My New Post"
date: 2026-12-18
tags: ["Astro", "Security", "Notes"]
summary: "One sentence that explains what this post is about."
draft: false
---

Write the post here.
```

The filename becomes the URL slug: `/blog/my-new-post/`. Set `draft: true` to hide a post from production builds while keeping it visible during local development.

Code fences are syntax-highlighted at build time by Astro/Shiki. Post pages automatically add a copy button to every code block and calculate reading time from the Markdown body.

## Edit page content

### About Me — `content/about.md`

Frontmatter controls the homepage status card and About page sidebar:

```yaml
eyebrow: "Leadership // Profile"
title: "About Me"
summary: "Short bio summary."
status: "ONLINE"
statusLabel: "Available for select collaborations"
location: "Remote // UTC-6"
currently: "Building tactical-grade web interfaces"
focus: ["Interface systems", "Developer tooling"]
stack: ["TypeScript", "Astro", "Go"]
```

Everything after the frontmatter is rendered as the About page body.

### Contact Me — `content/contact.md`

Configure any subset of these fields:

```yaml
telegram: "e1l1ya"
github: "e1l1ya"
linkedin: "e1l1ya"
twitter: "e1l1ya"
email: "you@example.com"      # optional
pgp: "https://github.com/e1l1ya.gpg"  # optional URL or fingerprint
availability: "OPEN"
responseWindow: "24–48H"
```

Handles can be plain usernames or full profile URLs. Each configured channel becomes a HUD action card with an open link and a copy button. The Markdown body below the frontmatter is rendered as uplink notes.

### Projects — `content/projects.md`

Curate repositories in frontmatter:

```yaml
githubUsername: "e1l1ya"
repos:
  - name: "VBank"
    description: "Short project description."
    language: "Dart"
    topics: ["flutter", "security-lab"]
    url: "https://github.com/e1l1ya/VBank"
    pinned: true
    stars: 14
    forks: 2
    updatedAt: "2026-06-26T18:27:34Z"
    archived: false
```

`data/projects.json` is optional. If present, entries in its `repos` array override matching repositories by name and append new ones. Use it as a local fallback or to override metadata without editing the Markdown list.

At build time, the site requests `https://api.github.com/users/e1l1ya/repos` and enriches matching repositories with live stars, forks, last-updated timestamps, and archived state. If the request fails, is rate-limited, or is disabled with `GITHUB_ENRICH=false`, the local Markdown and JSON values are used.

## Blog search and tags

The `/blog/` archive embeds each post's title, summary, tags, and plain-text body in the generated HTML. A small client-side script filters cards instantly:

- Type in the search field for full-text search across title, summary, tags, and body.
- Click a tag chip to filter; click it again or use **Clear filters** to reset.
- Open `/blog/tags/` for the complete tag index.
- Press `/` anywhere on the archive to focus search.
- Filters are mirrored to `?q=` and `?tag=` query parameters so filtered views can be linked.

No search service or server is required.

## Deploy to GitHub Pages

The repository is configured for the user site `e1l1ya/e1l1ya.github.io`, so the base path is `/` and the site is served from `https://e1l1ya.github.io`.

1. Push this repository to `e1l1ya/e1l1ya.github.io` (already the configured remote `origin`).
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` or `master`, or run the workflow manually from the **Actions** tab.
4. Open `https://e1l1ya.github.io` once the **Deploy** job finishes.

Pages enablement is a one-time manual step: the workflow cannot turn Pages on by itself, because the default `GITHUB_TOKEN` is not allowed to change repository settings. Set the source before the first push, otherwise the **Configure Pages** step fails with a message asking you to enable Pages.

Because `e1l1ya.github.io` is a user site, it is served from the deployed workflow artifact rather than from a branch. The local branch is `master` while the remote default is `main`; both are listed in the workflow trigger, so either push deploys. To align the default branch with the deployed source, run `git branch -M master main` before pushing.

`.github/workflows/deploy.yml` uses:

- `actions/checkout@v5`
- `actions/setup-node@v5` with Node 24 and npm cache
- `npm ci` and `npm run build`
- `actions/configure-pages@v6`
- `actions/upload-pages-artifact@v5` with `path: ./dist`
- `actions/deploy-pages@v5`

The build step receives `GITHUB_TOKEN` so live repository enrichment has a higher API rate limit.

## Design system notes

Tailwind v4 is configured CSS-first in `src/styles/global.css`:

- Semantic tokens: `--color-hud-bg`, `--color-hud-panel`, `--color-hud-line`, `--color-hud-lime`, `--color-hud-green`, `--color-hud-mint`, `--color-hud-text`, `--color-hud-muted`
- Typography tokens: `--font-display` (Chakra Petch) and `--font-mono` (IBM Plex Mono), with system fallbacks
- Component primitives: `.hud-panel-shell`, `.hud-panel-inner`, `.hud-bracket`, `.hud-chip`, `.hud-tag`, `.hud-button`, `.hud-input`, `.hud-prose`, `.code-frame`
- Responsive behavior: the desktop connector SVG is hidden below `1023px`, where the hub and four modules become a clean vertical stack
- Accessibility: visible focus states, semantic `aria-pressed` tag filters, skip link, and `prefers-reduced-motion` handling

## License

MIT. See [LICENSE](./LICENSE).
