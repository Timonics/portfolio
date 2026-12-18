import type { CSSProperties, ReactNode } from "react";
import type { DiagramId } from "@/lib/projects";

interface BoxProps {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  sub?: string;
  hot?: boolean;
  dashed?: boolean;
}

function Box({ x, y, w, h = 44, label, sub, hot, dashed }: BoxProps) {
  const mid = y + h / 2 + 5;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        className={hot ? "hot" : "box"}
        strokeDasharray={dashed ? "5 5" : undefined}
      />
      <text x={x + 12} y={sub ? mid - 9 : mid} className={hot ? "ink" : undefined}>
        {label}
      </text>
      {sub && (
        <text x={x + 12} y={mid + 10} className={hot ? "ink" : "sub"}>
          {sub}
        </text>
      )}
    </g>
  );
}

/** pathLength=100 lets one dash animation fit a wire of any length. */
function Wire({ d, delay = 0, live = true }: { d: string; delay?: number; live?: boolean }) {
  return (
    <>
      <path d={d} pathLength={100} className="wire" />
      {live && (
        <path
          d={d}
          pathLength={100}
          className="pulse"
          style={{ "--delay": `${delay}s` } as CSSProperties}
        />
      )}
    </>
  );
}

const LEDGER = ["initiated", "processing", "succeeded", "escrow held", "part released"];
const CHECKED_ROWS = ["Match", "Match", "No match", "Match", null];

const DRAWINGS: Record<DiagramId, ReactNode> = {
  cerberus: (
    <>
      <rect x="140" y="22" width="148" height="236" className="wire" strokeDasharray="4 5" />
      <text x="152" y="145" className="sub">
        One process
      </text>
      <Wire d="M106 72 H152" />
      <Wire d="M106 208 H152" delay={1.4} />
      <Wire d="M276 72 H345 V106" delay={0.8} />
      <Wire d="M276 208 H345 V174" delay={2.2} />
      <Box x={4} y={46} w={102} h={52} label="Apps" sub="JWT" />
      <Box x={4} y={182} w={102} h={52} label="Operators" sub="API key" />
      <Box x={152} y={46} w={124} h={52} label="Public" sub="port 3000" hot />
      <Box x={152} y={182} w={124} h={52} label="Admin" sub="port 3001" hot />
      <Box x={304} y={106} w={92} h={68} label="Postgres" sub="Redis" />
    </>
  ),
  charon: (
    <>
      {["Stripe", "Paystack", "Flutterwave"].map((name, i) => (
        <g key={name}>
          <Wire d={`M104 ${62 + i * 78} H124 V140 H144`} delay={i * 1.05} />
          <Box x={4} y={40 + i * 78} w={100} label={name} />
        </g>
      ))}
      <Wire d="M228 140 H252" delay={0.6} />
      <Box x={140} y={112} w={88} h={56} label="Verify" sub="signature" />
      {LEDGER.map((entry, i) => {
        const latest = i === LEDGER.length - 1;
        return (
          <g key={entry}>
            <rect x="252" y={24 + i * 47} width="144" height="41" className={latest ? "hot" : "box"} />
            <text x="264" y={50 + i * 47} className={latest ? "ink" : "sub"}>
              {i + 1}
            </text>
            <text x="284" y={50 + i * 47} className={latest ? "ink" : undefined}>
              {entry}
            </text>
          </g>
        );
      })}
    </>
  ),
  calliope: (
    <>
      <Wire d="M112 140 H148" />
      <Wire d="M252 140 H270 V58 H288" delay={0.7} />
      <Wire d="M252 140 H288" live={false} />
      <Wire d="M270 140 V222 H288" live={false} />
      <Box x={4} y={112} w={108} h={56} label="Request" sub="org A token" />
      <Box x={148} y={112} w={104} h={56} label="One check" sub="whose blog?" hot />
      <Box x={288} y={30} w={108} h={56} label="Blog A" sub="opens" hot />
      <Box x={288} y={112} w={108} h={56} label="Blog B" sub="403" />
      <Box x={288} y={194} w={108} h={56} label="Unknown" sub="404" />
    </>
  ),
  "editorial-quality": (
    <>
      <Wire d="M112 96 H146" />
      <Wire d="M248 96 H282" delay={0.8} />
      <Wire d="M339 124 V190" delay={1.6} />
      <Wire d="M310 68 V36 H197 V68" delay={2.4} />
      <text x="202" y="26" className="sub">
        rewrite, up to 3
      </text>
      <Box x={4} y={68} w={108} h={56} label="Research" sub="web sources" />
      <Box x={146} y={68} w={102} h={56} label="Draft" sub="their voice" />
      <Box x={282} y={68} w={114} h={56} label="Score" sub="18 metrics" hot />
      <Box x={282} y={190} w={114} h={56} label="Editor" sub="decides" />
      <text x="4" y="214" className="sub">
        The bar is set by the
      </text>
      <text x="4" y="234" className="sub">
        site’s own articles.
      </text>
    </>
  ),
  lifedata: (
    <>
      <rect x="4" y="26" width="218" height="214" className="wire" strokeDasharray="4 5" />
      <text x="20" y="52" className="sub">
        In the browser
      </text>
      <Wire d="M113 124 V164" />
      <Wire d="M206 192 H258" delay={1} />
      <Wire d="M327 164 V124" delay={2} />
      <Box x={20} y={68} w={186} h={56} label="Identity number" sub="123 4567 8901" />
      <Box x={20} y={164} w={186} h={56} label="Encrypted" sub="b7F2…9xQ=" hot />
      <Box x={258} y={164} w={138} h={56} label="Server" sub="checks record" />
      <Box x={258} y={68} w={138} h={56} label="Reviewer" sub="decides" />
    </>
  ),
  verifyhub: (
    <>
      {CHECKED_ROWS.map((result, i) => {
        const y = 18 + i * 50;
        const match = result === "Match";
        return (
          <g key={i}>
            <rect x="4" y={y} width="268" height="42" className="box" />
            <text x="18" y={y + 26} className="sub">
              {i + 1}
            </text>
            <text x="44" y={y + 26} className={result ? undefined : "sub"}>
              {result ? "Name, birth date, phone" : "Checking…"}
            </text>
            {result ? (
              <>
                <rect x="280" y={y} width="116" height="42" className={match ? "hot" : "box"} />
                <text x="296" y={y + 26} className={match ? "ink" : undefined}>
                  {result}
                </text>
              </>
            ) : (
              <Wire d={`M280 ${y + 21} H396`} />
            )}
          </g>
        );
      })}
    </>
  ),
  velto: (
    <>
      {["tailor.velto", "salon.velto", "shoes.velto"].map((shop, i) => (
        <g key={shop}>
          <Wire d={`M108 ${62 + i * 78} H128 V140 H148`} delay={i * 1.05} />
          <Box x={4} y={40 + i * 78} w={104} label={shop} />
        </g>
      ))}
      {["Email", "WhatsApp", "Analytics"].map((queue, i) => (
        <g key={queue}>
          <Wire d={`M256 140 H274 V${62 + i * 78} H294`} delay={0.5 + i * 1.05} />
          <Box x={294} y={40 + i * 78} w={102} label={queue} />
        </g>
      ))}
      <Box x={146} y={108} w={110} h={64} label="One app" sub="which shop?" hot />
    </>
  ),
};

export function Diagram({
  id,
  alt,
  className = "",
}: {
  id: DiagramId;
  alt: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 280"
      role="img"
      aria-label={alt}
      className={`diagram h-auto w-full ${className}`}
    >
      {DRAWINGS[id]}
    </svg>
  );
}

/** How the Timonics services connect. */
export function SystemMap() {
  return (
    <svg
      viewBox="0 0 400 344"
      role="img"
      aria-label="Cerberus issues tokens that Editorial Quality and Calliope check with auth-guard. Editorial Quality writes drafts into Calliope, and WideAngle publishes from Calliope. Charon, the payments service, is not connected yet."
      className="diagram h-auto w-full"
    >
      <Wire d="M170 64 V96 H97 V140" />
      <Wire d="M230 64 V96 H303 V140" delay={0.8} />
      <Wire d="M190 168 H210" delay={1.6} />
      <Wire d="M303 196 V272" delay={2.4} />
      <text x="200" y="116" textAnchor="middle" className="sub">
        tokens, checked by
      </text>
      <text x="200" y="132" textAnchor="middle" className="sub">
        auth-guard
      </text>
      <Box x={120} y={8} w={160} h={56} label="Cerberus" sub="identity, rate-limit" hot />
      <Box x={4} y={140} w={186} h={56} label="Editorial Quality" sub="writes drafts" />
      <Box x={210} y={140} w={186} h={56} label="Calliope" sub="stores content" />
      <Box x={4} y={272} w={186} h={56} label="Charon" sub="payments, joins next" dashed />
      <Box x={210} y={272} w={186} h={56} label="WideAngle" sub="publishes it" />
    </svg>
  );
}
