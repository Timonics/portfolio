import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/jpg/portrait.jpg";
import { Bands } from "@/components/Bands";
import { ProjectRow } from "@/components/ProjectRow";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

const PACKAGES = [
  {
    name: "@timonics/auth-guard",
    body: "Adds token checks and permission scopes to a NestJS app with one import, over REST or GraphQL, so each service doesn’t carry its own copy of the same security code.",
  },
  {
    name: "@timonics/rate-limit",
    body: "Five rate-limiting algorithms for NestJS, Express and plain Node.js, backed by Redis or memory. Cerberus uses it to slow down password guessing per IP and per account.",
  },
];

export default function Home() {
  return (
    <>
      <section className="grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1fr_minmax(0,36vw)]">
        <div className="flex flex-col justify-between gap-8 px-[clamp(1.25rem,4vw,4rem)] pt-8 pb-10 lg:pt-12 lg:pb-14">
          <h1 className="display text-[23.2vw] lg:text-[min(15.2vw,38svh)]">
            <span className="drive-in block">Michael</span>
            <span className="drive-in block text-danfo [--d:120ms]">Oderinde</span>
          </h1>
          <div className="rise-in [--d:300ms]">
            <p className="max-w-[36rem] text-xl leading-snug font-medium text-balance sm:text-2xl">
              I started out breaking other people’s software as a tester. Now I build backends that are
              hard to break: sign-in, payments and the data underneath, in NestJS and TypeScript.
            </p>
            <p className="mt-3 text-dim">{SITE.role}. Lagos, Nigeria, and open to remote.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link href="/projects" className="action">
                See the work
              </Link>
              <Link href="/resume" className="action-quiet">
                Read my resume
              </Link>
            </div>
          </div>
        </div>
        <div className="portrait portrait-in aspect-square sm:aspect-[16/10] lg:aspect-auto">
          <div className="absolute -inset-x-px -top-px bottom-18 overflow-hidden">
            <Image
              src={portrait}
              alt="Michael Oderinde in a navy blazer and open-collared shirt"
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="settle object-cover object-[52%_30%]"
            />
          </div>
          <div
            className="stripes stripes-in absolute inset-x-0 bottom-6 [--stripe:var(--color-ink)]"
            aria-hidden="true"
          />
        </div>
      </section>

      <Bands />

      <section className="wrap pt-12 lg:pt-20">
        <h2 className="reveal max-w-[46rem] pb-12 text-2xl leading-snug font-medium sm:text-3xl lg:pb-20">
          <span className="text-danfo">Timonics</span> is my own platform. Cerberus signs people in,
          Calliope stores the writing and Editorial Quality drafts it. Charon will handle the money.
        </h2>
        {PROJECTS.slice(0, 4).map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
        <div className="border-t border-line py-12">
          <Link href="/projects#timonics" className="action-quiet text-xl">
            See how Timonics fits together, and my client work
          </Link>
        </div>
      </section>

      <section className="wrap grid gap-6 py-20 lg:grid-cols-12 lg:gap-12 lg:py-32">
        <h2 className="wipe display text-[clamp(3rem,7vw,6.5rem)] lg:col-span-6">Published on npm</h2>
        <dl className="space-y-10 lg:col-span-6">
          {PACKAGES.map(({ name, body }) => (
            <div key={name} className="reveal">
              <dt className="text-xl sm:text-2xl">
                <a
                  href={`https://www.npmjs.com/package/${name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline decoration-danfo decoration-2 underline-offset-8 hover:text-danfo"
                >
                  {name}
                </a>
              </dt>
              <dd className="mt-4 max-w-[36rem] text-lg text-dim">{body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
