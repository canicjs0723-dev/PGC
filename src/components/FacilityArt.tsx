import type { CabinetIcon, Glyph } from "@/content/facilities";

// Drawings for the Facilities page: the in-room wall switch, the entrance panel and small line icons.
// The labels inside the drawings stay in Korean because that is what is printed on the real panels.

const GOLD = "#e0a64a";
const MARK = "#d4b27a";

function GlyphShapes({ glyph }: { glyph: Glyph }) {
  switch (glyph) {
    case "power":
      return (
        <>
          <path d="M7.5 6.8a7 7 0 1 0 9 0" />
          <path d="M12 3v8" />
        </>
      );
    case "bulb":
      return (
        <>
          <path d="M8.5 14.5a5.5 5.5 0 1 1 7 0c-.8.7-1.2 1.4-1.2 2.5h-4.6c0-1.1-.4-1.8-1.2-2.5z" />
          <path d="M9.8 20h4.4" />
        </>
      );
    case "allOff":
      return (
        <>
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
        </>
      );
    case "gas":
      return <path d="M12 3c3 4 6 6.5 6 10.5A6 6 0 0 1 6 13.5c0-2.6 1.4-4.2 3-6 .3 2 1.2 3 2.2 3.5C11 7.8 11 5.4 12 3z" />;
    case "elevator":
      return (
        <>
          <rect x="5" y="3" width="14" height="18" rx="1" />
          <path d="M12 3v18M8.5 9.5l1.5-2 1.5 2M12.5 14.5l1.5 2 1.5-2" />
        </>
      );
    case "hallway":
      return (
        <>
          <path d="M6 10h12l-2-5H8z" />
          <path d="M12 13v2M7 14l-1.5 1.5M17 14l1.5 1.5M12 18v3" />
        </>
      );
    case "info":
      return <path d="M5 7h14M5 12h14M5 17h14" />;
  }
}

/** A 24×24 glyph placed inside a larger drawing; the stroke keeps the same visual weight at any scale. */
function PlacedGlyph({ glyph, x, y, scale = 1, color }: { glyph: Glyph; x: number; y: number; scale?: number; color: string }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill="none"
      stroke={color}
      strokeWidth={1.6 / scale}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <GlyphShapes glyph={glyph} />
    </g>
  );
}

export function GlyphIcon({ glyph, color, className }: { glyph: Glyph; color: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <PlacedGlyph glyph={glyph} x={0} y={0} color={color} />
    </svg>
  );
}

const marker = { fill: "none", stroke: MARK, strokeWidth: 2, strokeDasharray: "6 5" } as const;

/** The in-room wall switch. `highlight` outlines the heating controls or the three light buttons. */
export function WallSwitch({ highlight, label, className }: { highlight: "heating" | "lights"; label: string; className?: string }) {
  const topBulbs = [
    { x: 223, y: 27, on: true },
    { x: 287, y: 27, on: false },
    { x: 223, y: 77, on: true },
    { x: 287, y: 77, on: true },
  ];
  return (
    <svg viewBox="0 0 360 250" role="img" aria-label={label} className={className}>
      <rect x="1" y="1" width="358" height="248" rx="12" fill="#1c1b19" stroke="#3b3934" />
      <rect x="24" y="22" width="128" height="114" rx="4" fill="#0e0e0d" />
      <text x="88" y="58" textAnchor="middle" fill="#8ec5e8" fontSize="24" fontWeight="600" letterSpacing="1">
        0.0
      </text>
      <line x1="40" y1="72" x2="136" y2="72" stroke="#8ec5e8" strokeOpacity="0.5" />
      <text x="56" y="110" textAnchor="middle" fill="#8ec5e8" fontSize="9.5">
        실내온도
      </text>
      <text x="108" y="114" textAnchor="middle" fill="#8ec5e8" fontSize="28" fontWeight="600">
        24°
      </text>
      <PlacedGlyph glyph="power" x={38} y={170} color="#d8d5cf" />
      <text x="50" y="214" fill="#bdb8af" fontSize="10" textAnchor="middle">
        난방전원
      </text>
      <path d="M102 172l9-8 9 8M102 194l9 8 9-8" fill="none" stroke="#d8d5cf" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="111" y="226" fill="#bdb8af" fontSize="10" textAnchor="middle">
        온도
      </text>
      {topBulbs.map((b) => (
        <g key={`${b.x}-${b.y}`}>
          <PlacedGlyph glyph="bulb" x={b.x} y={b.y} scale={0.75} color={b.on ? GOLD : `${GOLD}66`} />
          <text x={b.x + 9} y={b.y + 33} fill={b.on ? "#bdb8af" : "#6f6b64"} fontSize="10" textAnchor="middle">
            전등
          </text>
        </g>
      ))}
      <line x1="196" y1="130" x2="336" y2="130" stroke="#3b3934" />
      {[1, 2, 3].map((n) => {
        const x = 213 + (n - 1) * 44;
        return (
          <g key={n}>
            <PlacedGlyph glyph="bulb" x={x} y={167} scale={11 / 12} color={GOLD} />
            <text x={x + 11} y="208" textAnchor="middle" fill={GOLD} fontSize="10.5" fontWeight="600">
              전등{n}
            </text>
          </g>
        );
      })}
      {highlight === "heating" ? (
        <>
          <rect x="15" y="13" width="146" height="132" rx="8" {...marker} />
          <rect x="22" y="156" width="116" height="78" rx="8" {...marker} />
        </>
      ) : (
        <rect x="194" y="152" width="150" height="70" rx="8" {...marker} />
      )}
    </svg>
  );
}

const panelButtons: { glyph: Glyph; ko: string }[] = [
  { glyph: "allOff", ko: "일괄소등" },
  { glyph: "gas", ko: "가스차단" },
  { glyph: "elevator", ko: "엘리베이터" },
  { glyph: "hallway", ko: "복도등" },
  { glyph: "info", ko: "정보" },
];

/** The entrance panel by the front door. `highlightHallway` outlines the Hallway Light button. */
export function EntrancePanel({ highlightHallway = false, label, className }: { highlightHallway?: boolean; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 150 270" role="img" aria-label={label} className={className}>
      <rect x="1" y="1" width="148" height="268" rx="12" fill="#1c1b19" stroke="#3b3934" />
      {panelButtons.map((b, i) => (
        <g key={b.ko}>
          <PlacedGlyph glyph={b.glyph} x={64} y={23 + i * 50} scale={11 / 12} color={b.glyph === "gas" ? "#e2643c" : GOLD} />
          <text x="75" y={58 + i * 50} textAnchor="middle" fill="#d8d5cf" fontSize="11">
            {b.ko}
          </text>
        </g>
      ))}
      {highlightHallway && <rect x="20" y="166" width="110" height="50" rx="8" {...marker} />}
    </svg>
  );
}

export function CabinetGlyph({ icon, className }: { icon: CabinetIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {icon === "mug" && (
        <>
          <path d="M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
          <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" />
        </>
      )}
      {icon === "bowl" && (
        <>
          <path d="M3.5 11h17a8.5 7 0 0 1-17 0z" />
          <path d="M9 20h6" />
        </>
      )}
      {icon === "plate" && (
        <>
          <ellipse cx="12" cy="12" rx="9" ry="4.5" />
          <ellipse cx="12" cy="12" rx="5" ry="2.3" />
        </>
      )}
      {icon === "glass" && <path d="M6.5 4h11l-1.4 15.2a1 1 0 0 1-1 .8H8.9a1 1 0 0 1-1-.8zM7 9h10" />}
    </svg>
  );
}
