import type { Metadata } from "next";
import { SystemMap } from "@/components/Diagram";
import { ProjectRow } from "@/components/ProjectRow";
import { getProject, GROUPS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Timonics, Michael Oderinde's own platform of identity, payments and content services, plus client work and earlier projects.",
};

export default function ProjectsPage() {
  return (
    <div className="wrap pb-24">
      <header className="py-14 lg:py-24">
        <h1 className="drive-in display text-[clamp(5rem,20vw,18rem)]">Work</h1>
        <nav aria-label="Sections" className="rise-in -ml-3 mt-6 [--d:200ms] flex flex-wrap text-lg font-semibold">
          {GROUPS.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="flex min-h-11 items-center px-3 text-dim hover:text-danfo">
              {title}
            </a>
          ))}
        </nav>
      </header>

      {GROUPS.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="rule-in relative pt-13 pb-16 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-danfo lg:pt-17">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className={group.id === "timonics" ? "lg:col-span-6" : "lg:col-span-12"}>
              <h2 id={`${group.id}-title`} className="wipe display text-[clamp(3.5rem,9vw,8rem)] text-danfo">
                {group.title}
              </h2>
              <p className="reveal mt-6 max-w-[36rem] text-xl">{group.intro}</p>
            </div>
            {group.id === "timonics" && (
              <div className="reveal bg-panel p-4 sm:p-8 lg:col-span-6">
                <SystemMap />
              </div>
            )}
          </div>

          <div className="mt-12">
            {group.slugs.map((slug) => {
              const project = getProject(slug);
              return project ? <ProjectRow key={slug} project={project} /> : null;
            })}
          </div>

          <ul className="border-t border-line">
            {group.links.map((item) => (
              <li key={item.name} className="reveal border-b border-line">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-1 py-5 transition-[padding] duration-300 hover:pl-3 sm:grid-cols-[16rem_1fr] sm:items-baseline"
                >
                  <span className="text-xl font-bold group-hover:text-danfo">{item.name}</span>
                  <span className="text-dim">{item.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
