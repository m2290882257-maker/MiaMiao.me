import { awards } from "@/content/awards";
import { PUBLIC_CONTACT_EMAIL } from "@/content/contact";
import { pageTemplates, type TemplatePage, type TemplateSlug } from "@/content/page-templates";
import { siteNavigation } from "@/content/site-navigation";
import { travelPlaces } from "@/content/travel-content";

export type SiteSearchEntry = {
  category: string;
  label: string;
  detail: string;
  href: string;
};

const pageEntries: SiteSearchEntry[] = siteNavigation.map((item) => {
  const slug = item.href.slice(1) as TemplateSlug;
  return {
    category: "Pages",
    label: item.label,
    detail: item.href === "/" ? "Introduction and selected work" : pageTemplates[slug].intro,
    href: item.href,
  };
});

export const globalSearchEntries: SiteSearchEntry[] = [
  ...pageEntries,
  ...pageTemplates.work.items.map((item, index) => ({
    category: "Projects",
    label: item.title,
    detail: item.eyebrow,
    href: `/work#item-${index + 1}`,
  })),
  { category: "Sections", label: "Photo Reel", detail: "A moving visual notebook", href: "#photos" },
  { category: "Contact", label: "Start a conversation", detail: PUBLIC_CONTACT_EMAIL, href: "#contact" },
];

export function getPageSearchEntries(page: TemplatePage): SiteSearchEntry[] {
  const items: SiteSearchEntry[] = page.slug === "awards"
    ? awards.map((item) => ({ category: "Awards", label: item.competition.en, detail: `${item.award.en} / ${item.year}`, href: `#award-${item.id}` }))
    : page.slug === "travel"
      ? travelPlaces.map((item) => ({ category: "Travel", label: item.title, detail: `${item.country} / ${item.date}`, href: `#travel-${item.id}` }))
      : page.items.map((item, index) => ({ category: page.label, label: item.title, detail: item.eyebrow, href: `#item-${index + 1}` }));

  return [...pageEntries, ...items];
}

export function filterSearchEntries(entries: readonly SiteSearchEntry[], query: string) {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return entries;
  return entries.filter((item) => `${item.category} ${item.label} ${item.detail}`.toLocaleLowerCase().includes(normalized));
}
