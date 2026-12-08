import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import ResumeView from "@/components/resume/ResumeView";
import { pages } from "@/data/pages";

const c = pages.resume;
export const generateMetadata = (): Metadata => pageMeta("/resume", c.meta);

export default function ResumePage() {
  return (
    <>
      <div className="no-print">
        <PageHeader {...c.header} />
      </div>
      <ResumeView />
    </>
  );
}
