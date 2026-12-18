import type { Metadata } from "next";
import Link from "next/link";
import { CREDENTIALS, JOBS, SKILLS, SUMMARY } from "@/lib/resume";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Michael Oderinde, backend software engineer working with NestJS, TypeScript and PostgreSQL.",
};

const section = "grid gap-8 border-t border-line py-14 lg:grid-cols-12 lg:gap-12 lg:py-20";
const heading = "wipe display text-[clamp(2.75rem,5vw,4.5rem)] lg:col-span-4";

export default function ResumePage() {
  return (
    <div className="wrap">
      <header className="py-14 lg:py-24">
        <h1 className="drive-in display text-[clamp(4.5rem,18vw,17rem)]">Resume</h1>
        <p className="rise-in mt-8 [--d:200ms] max-w-[46rem] text-lg sm:text-xl">{SUMMARY}</p>
        <div className="rise-in mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 [--d:300ms]">
          <a href={SITE.resume} download="Michael_Oderinde_CV.pdf" className="action">
            Download PDF
          </a>
          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="action-quiet"
          >
            Open in browser
          </a>
        </div>
      </header>

      <section className={section}>
        <h2 className={heading}>Experience</h2>
        <div className="space-y-14 lg:col-span-8">
          {JOBS.map((job) => (
            <div key={job.company} className="reveal max-w-[46rem]">
              <h3 className="text-xl font-bold text-danfo sm:text-2xl">{job.title}</h3>
              <p className="mt-1 font-semibold">{job.company}</p>
              <p className="text-dim">{job.dates}</p>
              <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-danfo">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
          <Link href="/projects" className="action-quiet">
            See the projects
          </Link>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>Skills</h2>
        <dl className="lg:col-span-8">
          {SKILLS.map(([area, tools]) => (
            <div
              key={area}
              className="reveal grid gap-1 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr]"
            >
              <dt className="font-bold">{area}</dt>
              <dd className="text-dim">{tools}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={section}>
        <h2 className={heading}>Education</h2>
        <dl className="space-y-6 lg:col-span-8">
          {CREDENTIALS.map(({ name, detail }) => (
            <div key={name} className="reveal">
              <dt className="text-xl font-bold">{name}</dt>
              <dd className="text-dim">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
