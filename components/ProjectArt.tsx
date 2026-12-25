import type { Project } from "@/lib/data";

/* Small inline-SVG illustrations, one per project. */
export default function ProjectArt({ kind }: { kind: Project["art"] }) {
  const v = "#ff6a1f", c = "#ffb347", w = "#ff4d2e";
  if (kind === "loop")
    return (
      <svg viewBox="0 0 520 210" role="img" aria-label="A part going out and a credit coming back in a loop">
        <g fill="none" strokeWidth="3" strokeLinecap="round">
          <path d="M170 105a90 62 0 0 1 180-0" stroke={v} /><path d="M350 105a90 62 0 0 1-180 0" stroke={c} strokeDasharray="2 9" />
        </g>
        <path d="M344 88l12 18-20 2z" fill={v} /><path d="M176 122l-12-18 20-2z" fill={c} />
        <g fontFamily="monospace" fontSize="13" textAnchor="middle" fill="#eef1fb">
          <rect x="60" y="82" width="86" height="46" rx="8" fill="rgba(255,106,31,.14)" stroke={v} /><text x="103" y="110">old part</text>
          <rect x="374" y="82" width="86" height="46" rx="8" fill="rgba(63,212,154,.12)" stroke="#3fd49a" /><text x="417" y="110">credit</text>
          <text x="260" y="108" fill={w}>deadline</text>
        </g>
      </svg>
    );
  if (kind === "crdt")
    return (
      <svg viewBox="0 0 520 210" role="img" aria-label="Two replicas merging into one text">
        <g fontFamily="monospace" fontSize="26" fontWeight="500">
          <rect x="50" y="40" width="170" height="48" rx="10" fill="rgba(255,106,31,.12)" stroke={v} /><text x="135" y="73" textAnchor="middle" fill="#eef1fb">RIYA<tspan fill={w}>!</tspan></text>
          <rect x="50" y="120" width="170" height="48" rx="10" fill="rgba(255,179,71,.1)" stroke={c} /><text x="135" y="153" textAnchor="middle" fill="#eef1fb">RIYA<tspan fill={c}>?</tspan></text>
          <rect x="320" y="80" width="160" height="52" rx="10" fill="rgba(63,212,154,.12)" stroke="#3fd49a" /><text x="400" y="116" textAnchor="middle" fill="#eef1fb">RIYA<tspan fill={c}>?</tspan><tspan fill={w}>!</tspan></text>
        </g>
        <path d="M225 64C270 64 270 106 316 106M225 144C270 144 270 106 316 106" fill="none" stroke="#9aa5c0" strokeWidth="1.6" strokeDasharray="4 4" />
      </svg>
    );
  if (kind === "graph")
    return (
      <svg viewBox="0 0 520 210" role="img" aria-label="Code graph with calls between functions">
        {[[90, 105], [200, 50], [200, 160], [320, 105], [430, 60], [430, 155]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="17" fill="rgba(255,106,31,.18)" stroke={i % 2 ? c : v} strokeWidth="1.6" />)}
        <path d="M107 98L185 56M107 112L185 154M217 56L303 100M217 154L303 112M337 98L414 64M337 112L414 150" stroke="#9aa5c0" strokeWidth="1.3" />
      </svg>
    );
  return (
    <svg viewBox="0 0 520 210" role="img" aria-label="Audio waveform with the quiet parts removed">
      {Array.from({ length: 54 }).map((_, i) => {
        const quiet = (i > 16 && i < 26) || i > 44;
        const h = quiet ? 4 : 18 + Math.abs(Math.sin(i * 0.9) * 52) + (i % 5) * 6;
        return <rect key={i} x={26 + i * 8.9} y={105 - h / 2} width="5" height={h} rx="2.5" fill={quiet ? "#3a4566" : i % 3 ? v : c} />;
      })}
    </svg>
  );
}
