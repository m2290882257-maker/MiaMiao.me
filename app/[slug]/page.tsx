import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTemplate } from "@/components/PageTemplate";
import { isTemplateSlug, pageTemplates, templateSlugs } from "@/content/page-templates";

export const dynamicParams = false;

export function generateStaticParams() {
  return templateSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isTemplateSlug(slug)) return {};
  const page = pageTemplates[slug];
  return {
    title: `${page.label} — Mia Miao`,
    description: page.intro,
  };
}

export default async function TemplateRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isTemplateSlug(slug)) notFound();
  return <PageTemplate page={pageTemplates[slug]} />;
}
