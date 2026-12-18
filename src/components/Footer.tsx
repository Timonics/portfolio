import Link from "next/link";
import { SITE } from "@/lib/site";

const linkClass = "flex min-h-11 items-center px-3 hover:underline";

export function Footer() {
  return (
    <footer className="on-danfo bg-danfo text-ink">
      <div className="wrap pt-16 pb-10 sm:pt-24">
        <p className="wipe display text-[clamp(3.5rem,13vw,12rem)]">Let’s talk</p>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <a
            href={`mailto:${SITE.email}`}
            className="w-fit py-2 text-[clamp(1.125rem,4.6vw,2rem)] font-bold underline decoration-2 underline-offset-8 transition-[text-decoration-thickness,text-underline-offset] duration-200 hover:decoration-[6px] hover:underline-offset-4"
          >
            {SITE.email}
          </a>
          <ul className="-mx-3 flex flex-wrap font-semibold">
            <li>
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                GitHub
              </a>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                LinkedIn
              </a>
            </li>
            <li>
              <Link href="/resume" className={linkClass}>
                Resume
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="stripes reveal-stripes [--stripe:var(--color-ink)]" aria-hidden="true" />
      <p className="wrap py-5 text-sm font-semibold">{SITE.name}, Lagos, Nigeria</p>
    </footer>
  );
}
