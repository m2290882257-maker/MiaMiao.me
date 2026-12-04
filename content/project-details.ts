import generatedMedia from "@/content/project-media.generated.json";
import generatedContent from "@/content/work-project-content.generated.json";
import { pageTemplates } from "@/content/page-templates";

export type ProjectDetailMedia = {
  kind: "image" | "video";
  src: string;
  originalName: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectDetailFact = {
  label: string;
  value: string;
};

export type ProjectDetailSection = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
};

export type ProjectDetailNarrative = {
  heroSummary: string;
  facts: ProjectDetailFact[];
  sections: ProjectDetailSection[];
  outcome: string;
};

export type ProjectDetail = {
  number: number;
  numberLabel: string;
  sourceId: string;
  title: string;
  projectName: string;
  category: string;
  summary: string;
  format: string;
  status: string;
  slug: string;
  media: ProjectDetailMedia[];
  nextNumber: number;
  narrative?: ProjectDetailNarrative;
};

type GeneratedManifest = {
  projects: Array<{
    number: number;
    sourceId: string;
    displayTitle: string;
    projectName: string;
    category: string;
    summary: string;
    format: string;
    status: string;
    slug: string;
    media: ProjectDetailMedia[];
  }>;
};

type GeneratedContent = {
  projects: Array<ProjectDetailNarrative & { projectId: number }>;
};

const manifest = generatedMedia as GeneratedManifest;
const content = generatedContent as GeneratedContent;
const contentByProject = new Map(content.projects.map((project) => [project.projectId, project]));
const workItems = pageTemplates.work.items;

export const projectDetails: ProjectDetail[] = manifest.projects
  .map((record) => {
    const workItem = workItems.find((item) => item.projectNumber === record.number);
    const narrative = contentByProject.get(record.number);
    return {
      ...record,
      numberLabel: String(record.number).padStart(2, "0"),
      title: workItem?.title ?? record.displayTitle,
      category: workItem?.eyebrow ?? record.category,
      summary: narrative?.heroSummary ?? workItem?.detail ?? record.summary,
      nextNumber: record.number === 1 ? workItems.length : record.number - 1,
      narrative,
    };
  })
  .sort((a, b) => b.number - a.number);

const projectDetailsByNumber = new Map(projectDetails.map((project) => [project.number, project]));

export function getProjectDetail(number: number | null) {
  return number === null ? null : projectDetailsByNumber.get(number) ?? null;
}

