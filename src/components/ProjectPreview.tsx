import type { Project } from "../data/content";

const P = {
  bg: "#0d1019",
  panel: "#151a28",
  line: "rgba(255,255,255,.1)",
  a: "#4f8cff",
  v: "#8b6cff",
  mute: "rgba(255,255,255,.18)",
};

function Frame({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="Illustrative preview, not a screenshot">
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={P.a} />
          <stop offset="1" stopColor={P.v} />
        </linearGradient>
        <radialGradient id={`r-${id}`} cx=".8" cy=".1" r=".9">
          <stop offset="0" stopColor="rgba(139,108,255,.35)" />
          <stop offset="1" stopColor="rgba(139,108,255,0)" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill={P.bg} />
      <rect width="320" height="180" fill={`url(#r-${id})`} />
      {children}
    </svg>
  );
}

const Bar = ({ x, y, w, g, id }: { x: number; y: number; w: number; g?: boolean; id: string }) => (
  <rect x={x} y={y} width={w} height="6" rx="3" fill={g ? `url(#g-${id})` : P.mute} />
);

export function ProjectPreview({ kind }: { kind: Project["preview"] }) {
  const id = kind;
  switch (kind) {
    case "assistant":
      return (
        <Frame id={id}>
          <rect x="70" y="18" width="180" height="144" rx="16" fill={P.panel} stroke={P.line} />
          <rect x="86" y="38" width="100" height="24" rx="12" fill={P.mute} />
          <rect x="130" y="72" width="104" height="24" rx="12" fill={`url(#g-${id})`} />
          <rect x="86" y="106" width="76" height="20" rx="10" fill={P.mute} />
          <circle cx="160" cy="146" r="11" fill={`url(#g-${id})`} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={186 + i * 8} y={140 - (i % 3) * 4} width="3" height={12 + (i % 3) * 8} rx="1.5" fill={P.a} opacity=".8" />
          ))}
          <text x="96" y="54" fontSize="8" fill="#cfd6ea">Hola, ¿cómo estás?</text>
          <text x="140" y="88" fontSize="8" fill="#fff">Hello, how are you?</text>
        </Frame>
      );
    case "study":
      return (
        <Frame id={id}>
          <rect x="40" y="26" width="110" height="128" rx="14" fill={P.panel} stroke={P.line} />
          <Bar x={54} y={44} w={60} g id={id} />
          <Bar x={54} y={62} w={82} id={id} />
          <Bar x={54} y={76} w={70} id={id} />
          <Bar x={54} y={90} w={78} id={id} />
          <Bar x={54} y={104} w={50} id={id} />
          <rect x="166" y="40" width="116" height="40" rx="12" fill={`url(#g-${id})`} opacity=".9" />
          <rect x="166" y="92" width="116" height="52" rx="12" fill={P.panel} stroke={P.line} />
          <Bar x={178} y={106} w={88} id={id} />
          <Bar x={178} y={120} w={64} id={id} />
        </Frame>
      );
    case "document":
      return (
        <Frame id={id}>
          <rect x="60" y="20" width="96" height="140" rx="10" fill="#e9edf8" opacity=".92" />
          {[38, 52, 66, 80, 94, 108].map((y, i) => (
            <rect key={y} x="74" y={y} width={i % 2 ? 56 : 68} height="5" rx="2.5" fill="#9aa4c2" />
          ))}
          <rect x="74" y="122" width="68" height="14" rx="4" fill={P.a} opacity=".35" />
          <rect x="176" y="34" width="96" height="112" rx="14" fill={P.panel} stroke={P.line} />
          <Bar x={190} y={50} w={60} g id={id} />
          <Bar x={190} y={68} w={72} id={id} />
          <Bar x={190} y={82} w={58} id={id} />
          <rect x="190" y="108" width="68" height="22" rx="11" fill={`url(#g-${id})`} />
        </Frame>
      );
    case "portfolio":
      return (
        <Frame id={id}>
          <rect x="30" y="22" width="260" height="136" rx="12" fill={P.panel} stroke={P.line} />
          <circle cx="46" cy="36" r="3" fill={P.mute} />
          <circle cx="57" cy="36" r="3" fill={P.mute} />
          <circle cx="68" cy="36" r="3" fill={P.mute} />
          <Bar x={52} y={64} w={90} g id={id} />
          <Bar x={52} y={80} w={120} id={id} />
          <Bar x={52} y={94} w={100} id={id} />
          <rect x="52" y="112" width="52" height="18" rx="9" fill={`url(#g-${id})`} />
          <circle cx="232" cy="92" r="34" fill="none" stroke={P.a} opacity=".6" />
          <ellipse cx="232" cy="92" rx="48" ry="14" fill="none" stroke={P.v} opacity=".7" />
          <circle cx="232" cy="92" r="16" fill={`url(#g-${id})`} />
        </Frame>
      );
    case "tasks":
      return (
        <Frame id={id}>
          {[0, 1, 2].map((c) => (
            <g key={c}>
              <rect x={28 + c * 92} y="24" width="82" height="132" rx="12" fill={P.panel} stroke={P.line} />
              <Bar x={40 + c * 92} y={38} w={36} g id={id} />
              {[0, 1, 2].slice(0, 3 - c).map((r) => (
                <rect key={r} x={38 + c * 92} y={58 + r * 32} width="62" height="24" rx="7" fill={P.mute} />
              ))}
            </g>
          ))}
        </Frame>
      );
    default:
      return (
        <Frame id={id}>
          <rect x="100" y="40" width="120" height="100" rx="16" fill="none" stroke={P.mute} strokeDasharray="6 6" />
          <path d="M160 74v32M144 90h32" stroke={`url(#g-${id})`} strokeWidth="5" strokeLinecap="round" />
        </Frame>
      );
  }
}
