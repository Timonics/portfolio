import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, call or find Michael Oderinde on LinkedIn and GitHub.",
};

const CHANNELS = [
  { name: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { name: "Phone", value: SITE.phone.label, href: SITE.phone.href },
  { name: "LinkedIn", value: "michael-oderinde-3a02691b7", href: SITE.linkedin },
  { name: "GitHub", value: "Timonics", href: SITE.github },
];

export default function ContactPage() {
  return (
    <div className="wrap pb-24">
      <header className="py-14 lg:py-24">
        <h1 className="drive-in display text-[clamp(4.5rem,17vw,16rem)]">Contact</h1>
        <p className="rise-in mt-6 [--d:200ms] max-w-[38rem] text-xl">
          I’m open to full-time roles and freelance projects. Tell me what you’re building and
          where it’s stuck.
        </p>
      </header>
      <dl>
        {CHANNELS.map(({ name, value, href }, i) => (
          <div
            key={name}
            className="rise-in grid gap-1 border-t border-line py-6 sm:grid-cols-[14rem_1fr] sm:items-baseline"
            style={{ "--d": `${300 + i * 80}ms` } as CSSProperties}
          >
            <dt className="text-dim">{name}</dt>
            <dd>
              <a
                href={href}
                className="inline-block py-1 text-[clamp(1.125rem,4.8vw,2rem)] font-bold transition-[color,translate] duration-300 hover:translate-x-3 hover:text-danfo"
              >
                {value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
