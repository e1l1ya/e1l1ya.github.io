export type StatKey = "posts" | "categories" | "tags" | "words";

export interface RadarCategoryConfig {
  name: string;
  slug: string;
  description?: string;
}

export interface SideNodeConfig {
  label: string;
  href: string;
  glyph: string;
  external?: boolean;
}

export interface SiteConfig {
  site: {
    title: string;
    description: string;
    tagline: string;
    url: string;
    author: string;
    locale: string;
  };
  theme: {
    colors: {
      background: string;
      foreground: string;
      muted: string;
      line: string;
      accent: string;
      panel: string;
    };
  };
  nav: { label: string; href: string }[];
  quickLinks: { label: string; href: string; external?: boolean }[];
  socialLinks: { label: string; href: string; external?: boolean }[];
  projects: {
    name: string;
    description: string;
    href: string;
    tags: string[];
  }[];
  radar: {
    categories: RadarCategoryConfig[];
    sideNodes: { left: SideNodeConfig[]; right: SideNodeConfig[] };
    stats: { key: StatKey; label: string }[];
    legend: string;
    maxLinesPerConnection: number;
  };
  features: {
    search: boolean;
    rss: boolean;
  };
}

export const siteConfig: SiteConfig = {
  site: {
    title: "e1l1ya",
    description:
      "A personal blog about code, systems, design, and building things on the web.",
    tagline: "Notes on code, systems, and making things.",
    url: "https://e1l1ya.github.io",
    author: "e1l1ya",
    locale: "en",
  },
  theme: {
    colors: {
      background: "#0b0a08",
      foreground: "#efe6cf",
      muted: "#b8ad95",
      line: "#6f6655",
      accent: "#d8b56d",
      panel: "#12100c",
    },
  },
  nav: [
    { label: "Posts", href: "/posts/" },
    { label: "Tags", href: "/tags/" },
    { label: "Projects", href: "/projects/" },
  ],
  quickLinks: [
    { label: "About", href: "/about/" },
    { label: "RSS", href: "/rss.xml" },
    { label: "GitHub", href: "https://github.com/e1l1ya", external: true },
  ],
  socialLinks: [
    { label: "GitHub", href: "https://github.com/e1l1ya", external: true },
    { label: "RSS", href: "/rss.xml" },
  ],
  projects: [
    {
      name: "Radar Blog Template",
      description:
        "This site: an Astro + Tailwind blog with a build-time SVG radar homepage.",
      href: "https://github.com/e1l1ya/e1l1ya.github.io",
      tags: ["Astro", "Tailwind", "SVG"],
    },
    {
      name: "e1l1ya.github.io",
      description:
        "A static personal site deployed with GitHub Actions and GitHub Pages.",
      href: "https://e1l1ya.github.io",
      tags: ["GitHub Pages", "Static Site"],
    },
  ],
  radar: {
    categories: [
      {
        name: "Engineering",
        slug: "engineering",
        description:
          "Implementation notes, architecture, and lessons from building software.",
      },
      {
        name: "Design",
        slug: "design",
        description:
          "Interface details, visual systems, and interaction design.",
      },
      {
        name: "Notes",
        slug: "notes",
        description: "Short observations, reading notes, and working ideas.",
      },
      {
        name: "Tools",
        slug: "tools",
        description:
          "Small utilities, workflows, and the tools used to make things.",
      },
    ],
    sideNodes: {
      left: [
        {
          label: "GitHub",
          href: "https://github.com/e1l1ya",
          glyph: "GH",
          external: true,
        },
        { label: "RSS", href: "/rss.xml", glyph: "RSS" },
        { label: "About", href: "/about/", glyph: "ABT" },
      ],
      right: [
        { label: "Projects", href: "/projects/", glyph: "PRJ" },
        { label: "Posts", href: "/posts/", glyph: "LOG" },
        { label: "Tags", href: "/tags/", glyph: "TAG" },
      ],
    },
    stats: [
      { key: "posts", label: "posts" },
      { key: "categories", label: "categories" },
      { key: "tags", label: "tags" },
      { key: "words", label: "words written" },
    ],
    legend: "segments = categories · lines = posts · arcs = shared tags",
    maxLinesPerConnection: 4,
  },
  features: {
    search: true,
    rss: true,
  },
};
