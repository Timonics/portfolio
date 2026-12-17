import Link from "next/link";
import { Diagram } from "@/components/Diagram";
import type { Project } from "@/lib/projects";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="group relative grid items-center gap-8 border-t border-line py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
      <div className="lg:col-span-7">
        <h3 className="display text-[clamp(3.75rem,10.5vw,10rem)] transition-colors group-hover:text-danfo">
          <Link
            href={`/projects/${project.slug}/case-study`}
            className="after:absolute after:inset-0"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-6 max-w-[34rem] text-lg sm:text-xl lg:mt-10">{project.summary}</p>
        <p className="mt-4 text-dim">
          {project.kind}. {project.status}.
        </p>
      </div>
      <div className="bg-panel p-4 sm:p-8 lg:col-span-5">
        <Diagram id={project.slug} alt={project.diagramAlt} />
      </div>
    </article>
  );
}
