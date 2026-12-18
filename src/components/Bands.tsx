const STACK = ["NestJS", "TypeScript", "PostgreSQL", "Redis", "GraphQL", "Prisma", "BullMQ", "Docker"];
const WORK = ["Sign-in", "Payments", "Rate limits", "Ledgers", "Content APIs", "Audit trails"];

function Band({
  words,
  className,
  reverse = false,
}: {
  words: string[];
  className: string;
  reverse?: boolean;
}) {
  const run = (
    <span className="flex shrink-0 items-center">
      {words.map((word) => (
        <span key={word} className="flex items-center gap-[0.5em] pr-[0.5em]">
          {word}
          <span className="size-[0.22em] rotate-45 bg-current" />
        </span>
      ))}
    </span>
  );

  return (
    <div
      className={`col-start-1 row-start-1 w-[110vw] overflow-hidden py-[0.3em] text-[clamp(2.25rem,6vw,5rem)] ${className}`}
    >
      <div
        className={`marquee display flex w-max leading-none ${reverse ? "marquee-reverse" : ""}`}
      >
        {run}
        {run}
      </div>
    </div>
  );
}

/** Two bands crossing like traffic: the tools, and what they build. */
export function Bands() {
  return (
    <div className="grid place-items-center overflow-x-clip py-[max(2rem,4vw)]" aria-hidden="true">
      <Band
        words={WORK}
        reverse
        className="-translate-y-[38%] rotate-[2.5deg] border-y border-line bg-panel text-transparent [-webkit-text-stroke:1.5px_var(--color-dim)] [--speed:55s]"
      />
      <Band words={STACK} className="-rotate-[2deg] bg-danfo text-ink" />
    </div>
  );
}
