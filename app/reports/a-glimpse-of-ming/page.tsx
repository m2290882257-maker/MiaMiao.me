import { PageTemplate } from "@/components/PageTemplate";
import { pageTemplates } from "@/content/page-templates";
import { MingEvaluation } from "./MingEvaluation";

export const metadata = {
  title: "A Glimpse of Ming · Video Evaluation — Mia Miao",
  description: "《见大明》视频评测。逐镜头查看原片、十维评分、判断、归因与决策。",
};

export default function ReportPage() {
  return (
    <PageTemplate page={pageTemplates.about}>
      <MingEvaluation />
    </PageTemplate>
  );
}
