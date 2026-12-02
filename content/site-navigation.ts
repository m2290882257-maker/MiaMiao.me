export const siteNavigation = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Awards", href: "/awards" },
  { label: "Travel", href: "/travel" },
  { label: "Photos", href: "/photos" },
  { label: "Tools", href: "/tools" },
] as const;

export type SiteNavigationItem = (typeof siteNavigation)[number];
