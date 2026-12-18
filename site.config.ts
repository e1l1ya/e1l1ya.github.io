export interface NavItem {
  label: string;
  href: string;
  code: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export const siteConfig = {
  site: {
    title: "e1l1ya",
    handle: "e1l1ya",
    description:
      "Tactical-grade notes on code, systems, security, and building things on the web.",
    url: "https://e1l1ya.github.io",
    author: "e1l1ya",
    locale: "en",
    githubUsername: "e1l1ya",
  },
  nav: [
    { label: "Home", href: "/", code: "00" },
    { label: "Blog", href: "/blog/", code: "01" },
    { label: "Projects", href: "/projects/", code: "02" },
    { label: "Contact", href: "/contact/", code: "03" },
    { label: "About", href: "/about/", code: "04" },
  ] satisfies NavItem[],
  footerLinks: [
    { label: "GitHub", href: "https://github.com/e1l1ya", external: true },
    { label: "Telegram", href: "https://t.me/e1l1ya", external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/e1l1ya", external: true },
  ] satisfies FooterLink[],
  telemetry: [
    { label: "SYS 01", value: "NOMINAL" },
    { label: "NET 02", value: "STATIC" },
    { label: "PWR 03", value: "STABLE" },
    { label: "LINK 04", value: "ENCRYPTED" },
    { label: "SEC 05", value: "CLEAR" },
  ],
};
