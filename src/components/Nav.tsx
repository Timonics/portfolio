"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/lib/site";

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ink">
      <div className="wrap flex h-16 items-center justify-between gap-2">
        <Link
          href="/"
          aria-label={`${SITE.name}, home`}
          className="display flex min-h-11 min-w-11 items-center text-2xl text-danfo"
        >
          <span className="sm:hidden">MO</span>
          <span className="hidden sm:inline">{SITE.name}</span>
        </Link>
        <nav aria-label="Main" className="-mr-1 flex sm:-mr-4">
          {NAV.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname.startsWith(href) ? "page" : undefined}
              className="flex min-h-11 items-center px-[clamp(0.25rem,2vw,0.5rem)] text-[clamp(0.875rem,4vw,0.9375rem)] font-semibold text-dim transition-colors hover:text-paper aria-[current=page]:text-danfo sm:px-4 sm:text-base"
            >
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
