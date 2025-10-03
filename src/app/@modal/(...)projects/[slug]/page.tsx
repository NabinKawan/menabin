import { ProjectContainer } from "@/app/projects/[slug]/page";
import { Modal } from "./modal";
import { PROJECTS_LIST } from "@/lib/constants";
import { slugify } from "@/lib/utils";

export default async function ProjectModal({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  console.log({ slug });
  const project = PROJECTS_LIST.find((p) => slugify(p.name) === slug);

  if (!project) return null;

  return (
    <Modal>
      <ProjectContainer project={project} compact />
    </Modal>
  );
}
