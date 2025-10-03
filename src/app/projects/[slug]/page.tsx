import { notFound } from "next/navigation";
import { PROJECTS_LIST } from "@/lib/constants";
import { slugify } from "@/lib/utils";
import TitleSection from "@/components/title-section";
import ProjectContainer from "@/components/project-details";

export default async function ProjectSpecificPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const project = PROJECTS_LIST.find((p) => slugify(p.name) === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-12 px-4 md:px-12 py-6 md:py-12">
      <div className="flex-1 md:max-w-[200px]">
        <TitleSection />
      </div>

      <div className="flex-1">
        <ProjectContainer project={project} />
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return PROJECTS_LIST.map((p) => ({
    slug: slugify(p.name),
  }));
}
