import type { Metadata } from "next";
import { ProjectRow } from "@/components/ProjectRow";
import { OTHER_WORK, PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies by Michael Oderinde: identity, payments, content, insurance onboarding and compliance software.",
};

export default function ProjectsPage() {
  return (
    <div className="wrap pb-24">
      <header className="py-14 lg:py-24">
        <h1 className="display text-[clamp(5rem,20vw,18rem)]">Work</h1>
        <p className="mt-6 max-w-[38rem] text-xl text-dim">
          Seven projects, what made each one hard, and what’s still unfinished.
        </p>
      </header>
      {/* Rows use h3 so they can also sit under a section heading on the home page. */}
      <h2 className="sr-only">Case studies</h2>
      {PROJECTS.map((project) => (
        <ProjectRow key={project.slug} project={project} />
      ))}
      <section className="border-t border-line pt-16">
        <h2 className="display text-5xl sm:text-6xl">Also on GitHub</h2>
        <ul className="mt-8">
          {OTHER_WORK.map((item) => (
            <li key={item.name} className="border-t border-line first:border-t-0">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:items-baseline"
              >
                <span className="text-xl font-bold group-hover:text-danfo">{item.name}</span>
                <span className="text-dim">{item.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
