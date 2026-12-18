import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Diagram } from "@/components/Diagram";
import { getProject, PROJECTS } from "@/lib/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: `${project.name} case study`, description: project.summary };
}

const heading = "wipe display text-[clamp(2.75rem,5vw,4.5rem)] lg:col-span-4";
const section = "grid gap-8 border-t border-line py-14 lg:grid-cols-12 lg:gap-12 lg:py-24";

export default async function CaseStudyPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <article>
      <header className="wrap pt-12 pb-14 lg:pt-20 lg:pb-20">
        <h1 className="drive-in display text-[clamp(4.5rem,20vw,20rem)] text-danfo">{project.name}</h1>
        <p className="rise-in mt-[max(2rem,4.5vw)] max-w-[44rem] [--d:200ms] text-2xl leading-snug font-medium sm:text-3xl">
          {project.summary}
        </p>
        <div className="rise-in mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 [--d:300ms]">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="action">
              Visit the live site
            </a>
          )}
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className={project.live ? "action-quiet" : "action"}
          >
            Read the code
          </a>
        </div>
      </header>

      <div className="bg-panel">
        <div className="wrap grid items-center gap-10 py-10 lg:grid-cols-12 lg:gap-16 lg:py-16">
          <Diagram id={project.slug} alt={project.diagramAlt} className="lg:col-span-8" />
          <dl className="grid gap-6 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            {[
              ["My role", project.role],
              ["Status", project.status],
              ["Built with", project.stack.join(", ")],
            ].map(([term, detail]) => (
              <div key={term}>
                <dt className="text-dim">{term}</dt>
                <dd className="font-semibold">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="wrap">
        <section className={`${section} border-t-0`}>
          <h2 className={heading}>The problem</h2>
          <div className="max-w-[42rem] space-y-5 text-lg sm:text-xl lg:col-span-8">
            {project.problem.map((paragraph) => (
              <p key={paragraph} className="reveal">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className={section}>
          <h2 className={heading}>What I decided</h2>
          <div className="space-y-12 lg:col-span-8">
            {project.decisions.map(({ title, body }) => (
              <div key={title} className="reveal max-w-[42rem]">
                <h3 className="text-xl leading-snug font-bold text-danfo sm:text-2xl">{title}</h3>
                <p className="mt-3 text-lg">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={section}>
          <h2 className={heading}>In the repo</h2>
          <dl className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {project.evidence.map(({ figure, label }) => (
              <div key={label} className="reveal flex flex-col-reverse justify-end gap-3">
                <dt className="text-dim">{label}</dt>
                <dd className="display text-7xl">{figure}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={section}>
          <h2 className={heading}>Still open</h2>
          <ul className="max-w-[42rem] space-y-4 text-lg lg:col-span-8">
            {project.open.map((item) => (
              <li key={item} className="reveal">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Link
        href={`/projects/${next.slug}/case-study`}
        className="group block border-t border-line hover:bg-panel"
      >
        <div className="wrap py-14 lg:py-20">
          <p className="text-dim">Next project</p>
          <p className="wipe display mt-3 text-[clamp(3.5rem,11vw,10rem)] transition-[color,translate] duration-300 group-hover:translate-x-4 group-hover:text-danfo">
            {next.name}
            <span aria-hidden="true" className="ml-[0.2em] inline-block transition-transform duration-300 group-hover:translate-x-4">
              →
            </span>
          </p>
        </div>
      </Link>
    </article>
  );
}
