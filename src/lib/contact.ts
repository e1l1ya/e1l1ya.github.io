import type { CollectionEntry } from "astro:content";

export type ContactEntry = CollectionEntry<"contact">;

export interface ContactLink {
  key: string;
  code: string;
  label: string;
  channel: string;
  display: string;
  copyValue: string;
  href?: string;
  external: boolean;
  icon: string;
  description: string;
}

function isUrl(value: string): boolean {
  return /^https?:\/\//i.test(value);
}

function cleanHandle(value: string): string {
  return value.trim().replace(/^@/, "");
}

function handleFromValue(value: string): string {
  if (!isUrl(value)) return cleanHandle(value);
  try {
    const url = new URL(value);
    const parts = url.pathname.split("/").filter(Boolean);
    return cleanHandle(parts[parts.length - 1] ?? value);
  } catch {
    return cleanHandle(value);
  }
}

export function buildContactLinks(data: ContactEntry["data"]): ContactLink[] {
  const links: ContactLink[] = [];

  if (data.telegram) {
    const value = data.telegram.trim();
    const handle = handleFromValue(value);
    links.push({
      key: "telegram",
      code: "CH-01",
      label: "Telegram",
      channel: "DIRECT",
      display: `@${handle}`,
      copyValue: `@${handle}`,
      href: isUrl(value) ? value : `https://t.me/${handle}`,
      external: true,
      icon: "telegram",
      description: "Fastest route for direct messages and time-sensitive coordination.",
    });
  }

  if (data.github) {
    const value = data.github.trim();
    const handle = handleFromValue(value);
    links.push({
      key: "github",
      code: "CH-02",
      label: "GitHub",
      channel: "CODE",
      display: `@${handle}`,
      copyValue: `@${handle}`,
      href: isUrl(value) ? value : `https://github.com/${handle}`,
      external: true,
      icon: "github",
      description: "Repositories, experiments, and issue threads.",
    });
  }

  if (data.linkedin) {
    const value = data.linkedin.trim();
    const handle = handleFromValue(value);
    links.push({
      key: "linkedin",
      code: "CH-03",
      label: "LinkedIn",
      channel: "PRO",
      display: `@${handle}`,
      copyValue: `@${handle}`,
      href: isUrl(value) ? value : `https://www.linkedin.com/in/${handle}`,
      external: true,
      icon: "linkedin",
      description: "Professional network and long-form background.",
    });
  }

  if (data.twitter) {
    const value = data.twitter.trim();
    const handle = handleFromValue(value);
    links.push({
      key: "twitter",
      code: "CH-04",
      label: "X / Twitter",
      channel: "SIGNAL",
      display: `@${handle}`,
      copyValue: `@${handle}`,
      href: isUrl(value) ? value : `https://x.com/${handle}`,
      external: true,
      icon: "x",
      description: "Short-form notes, links, and build updates.",
    });
  }

  if (data.email) {
    const value = data.email.trim();
    links.push({
      key: "email",
      code: "CH-05",
      label: "Email",
      channel: "MAIL",
      display: value,
      copyValue: value,
      href: `mailto:${value}`,
      external: false,
      icon: "mail",
      description: "Best route for detailed briefs and security reports.",
    });
  }

  if (data.pgp) {
    const value = data.pgp.trim();
    const isLink = isUrl(value);
    links.push({
      key: "pgp",
      code: "CH-06",
      label: "PGP Public Key",
      channel: "KEY",
      display: isLink ? value.replace(/^https?:\/\//, "") : value,
      copyValue: value,
      href: isLink ? value : undefined,
      external: true,
      icon: "key",
      description: "Public key for encrypted or verified correspondence.",
    });
  }

  return links;
}
