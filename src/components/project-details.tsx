import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

function TechStackBadges({
  techStack,
  compact = false,
}: {
  techStack: string[];
  compact?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {techStack.map((tech) => (
        <span
          key={tech}
          className={cn(
            "px-3 py-1 bg-slate-800 rounded-full text-slate-200",
            compact ? "text-xs" : "text-sm"
          )}
          aria-label={`Technology: ${tech}`}
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function ProjectLink({ link }: { link: string }) {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block mt-4 text-teal-400 hover:underline font-medium focus:outline-none focus:ring-2 focus:ring-teal-400 rounded"
    >
      Visit Project
    </Link>
  );
}

export default function ProjectContainer({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <main className={cn("max-w-5xl mx-auto", compact ? "text-sm" : "")}>
      {/* Image Preview */}
      {project.image && (
        <figure className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden mb-6 shadow-lg">
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 80vw"
            priority
          />
          <figcaption className="sr-only">
            {project.name} preview image
          </figcaption>
        </figure>
      )}

      {/* Title */}
      <header>
        <h1
          className={cn(
            "font-bold text-slate-200 mb-4",
            compact ? "text-2xl" : "text-3xl"
          )}
          aria-describedby="project-desc"
        >
          {project.name}
        </h1>
      </header>

      {/* Descriptions */}
      <div className="space-y-4 mb-6">
        <p
          id="project-desc"
          className={cn("text-slate-400", compact ? "text-sm" : "text-lg")}
        >
          {project.desc}
        </p>
        {project.additionalDesc && (
          <p
            className={cn(
              "text-slate-300",
              compact ? "text-sm line-clamp-3" : ""
            )}
          >
            {project.additionalDesc}
          </p>
        )}
      </div>

      {/* Tech Stack */}
      {project.techStack && project.techStack.length > 0 && (
        <section className="mb-6" aria-labelledby="tech-stack-heading">
          <h2
            id="tech-stack-heading"
            className={cn(
              "font-semibold text-slate-200 mb-2",
              compact ? "sr-only" : "md:not-sr-only"
            )}
          >
            Tech Stack
          </h2>
          <TechStackBadges techStack={project.techStack} compact={compact} />
        </section>
      )}

      {project.link && <ProjectLink link={project.link} />}
    </main>
  );
}
