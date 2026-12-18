import { siteConfig } from "../../site.config";

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//.test(href) || href.startsWith("mailto:");
}

export function absoluteUrl(path: string, site?: URL | string): string {
  const base = site ? new URL(site.toString()) : new URL(siteConfig.site.url);
  return new URL(path, base).toString();
}
