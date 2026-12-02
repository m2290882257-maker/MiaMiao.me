import generatedMedia from "@/content/project-media.generated.json";
import { pageTemplates } from "@/content/page-templates";

export type ProjectDetailMedia = {
  kind: "image" | "video";
  src: string;
  originalName: string;
  alt: string;
  width: number;
  height: number;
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

const manifest = generatedMedia as GeneratedManifest;
const workItems = pageTemplates.work.items;

export const projectDetails: ProjectDetail[] = manifest.projects
  .map((record) => {
    const workItem = workItems.find((item) => item.projectNumber === record.number);
    return {
      ...record,
      numberLabel: String(record.number).padStart(2, "0"),
      title: workItem?.title ?? record.displayTitle,
      category: workItem?.eyebrow ?? record.category,
      summary: workItem?.detail ?? record.summary,
      nextNumber: record.number === 1 ? workItems.length : record.number - 1,
    };
  })
  .sort((a, b) => b.number - a.number);

const projectDetailsByNumber = new Map(projectDetails.map((project) => [project.number, project]));

export function getProjectDetail(number: number | null) {
  return number === null ? null : projectDetailsByNumber.get(number) ?? null;
}

