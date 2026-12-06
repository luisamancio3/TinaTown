/* ── Pixel-art pieces for the Frutthon de Natal (PROTOTYPE) ── */

/** pixel rect in grid units */
function R({ x, y, w = 1, h = 1, c }: { x: number; y: number; w?: number; h?: number; c: string }) {
  return <rect x={x} y={y} width={w} height={h} fill={c} />;
}

export function PixelTree({ size = 120, lit = true }: { size?: number; lit?: boolean }) {
  const g = "#2e9e6a";
  const gd = "#1f7650";
  const rows: [number, number, number][] = [
    /* y, x, width */
    [3, 7, 2], [4, 6, 4], [5, 5, 6], [6, 4, 8],
    [7, 5, 6], [8, 4, 8], [9, 3, 10], [10, 2, 12],
    [11, 4, 8], [12, 3, 10], [13, 2, 12], [14, 1, 14], [15, 0, 16],
  ];
  const ornaments: [number, number, string][] = [
    [7, 5, "#ff4f9d"], [5, 8, "#ffd95e"], [9, 9, "#42d9cf"], [6, 10, "#e53950"],
    [4, 13, "#8d5dff"], [11, 12, "#ff4f9d"], [8, 13, "#ffd95e"], [2, 14, "#42d9cf"],
    [13, 14, "#e53950"], [6, 14, "#ffd95e"],
  ];
  return (
    <svg
      className={`natal-tree${lit ? " natal-tree--lit" : ""}`}
      width={size}
      height={(size * 19) / 16}
      viewBox="0 0 16 19"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* star */}
      <R x={7} y={0} w={2} c="#ffd95e" />
      <R x={6} y={1} w={4} c="#ffd95e" />
      <R x={7} y={2} w={2} c="#ffd95e" />
      {rows.map(([y, x, w]) => (
        <g key={y}>
          <R x={x} y={y} w={w} c={g} />
          <R x={x + w / 2} y={y} w={w / 2} c={gd} />
        </g>
      ))}
      {/* snow on the branch tips */}
      <R x={2} y={10} w={2} c="#f2f0ff" />
      <R x={12} y={10} w={2} c="#e2def5" />
      <R x={0} y={15} w={3} c="#f2f0ff" />
      <R x={13} y={15} w={3} c="#e2def5" />
      {ornaments.map(([x, y, c], i) => (
        <rect key={i} className={`natal-tree__ornament natal-tree__ornament--${i % 3}`} x={x} y={y} width={1} height={1} fill={c} />
      ))}
      {/* trunk */}
      <R x={6} y={16} w={4} h={3} c="#7a4a2a" />
      <R x={8} y={16} w={2} h={3} c="#5e381f" />
    </svg>
  );
}

export type GiftVariant = "open" | "locked" | "reinforced";

/** advent gift: open (unlocked event), wrapped (locked), chained (reinforced) */
export function PixelGift({
  variant,
  color = "#e53950",
  ribbon = "#ffd95e",
  size = 64,
}: {
  variant: GiftVariant;
  color?: string;
  ribbon?: string;
  size?: number;
}) {
  const shade = "rgba(0,0,0,0.22)";
  const lidY = variant === "open" ? 1 : 5;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      {variant === "open" && (
        <>
          {/* light spilling out of the open box */}
          <R x={4} y={4} w={8} h={3} c="rgba(255,217,94,0.35)" />
          <R x={3} y={2} w={1} c="#ffd95e" />
          <R x={12} y={3} w={1} c="#ffd95e" />
          <R x={7} y={0} w={1} c="#fff" />
        </>
      )}
      {/* box body */}
      <R x={2} y={7} w={12} h={9} c={color} />
      <R x={9} y={7} w={5} h={9} c={shade} />
      <R x={7} y={7} w={2} h={9} c={ribbon} />
      {/* lid (lifted when open) */}
      <g transform={variant === "open" ? "rotate(-14 3 6)" : undefined}>
        <R x={1} y={lidY} w={14} h={2} c={color} />
        <R x={1} y={lidY + 1} w={14} h={1} c={shade} />
        <R x={7} y={lidY} w={2} h={2} c={ribbon} />
        {/* bow */}
        <R x={5} y={lidY - 2} w={2} h={2} c={ribbon} />
        <R x={9} y={lidY - 2} w={2} h={2} c={ribbon} />
        <R x={7} y={lidY - 1} w={2} h={1} c={ribbon} />
      </g>
      {variant !== "open" && (
        /* padlock */
        <>
          <R x={6} y={9} w={4} h={1} c="#3f3a52" />
          <R x={6} y={9} w={1} h={2} c="#3f3a52" />
          <R x={9} y={9} w={1} h={2} c="#3f3a52" />
          <R x={5} y={11} w={6} h={4} c="#c9c4b8" />
          <R x={7} y={12} w={2} h={2} c="#3f3a52" />
        </>
      )}
      {variant === "reinforced" && (
        /* chains across the box */
        <>
          {[0, 2, 4, 6, 8, 10, 12, 14].map((x) => (
            <R key={`a${x}`} x={x} y={8 + x / 2} w={2} h={1} c="#8f8aa3" />
          ))}
          {[0, 2, 4, 6, 8, 10, 12, 14].map((x) => (
            <R key={`b${x}`} x={x} y={15 - x / 2} w={2} h={1} c="#6f6a82" />
          ))}
        </>
      )}
    </svg>
  );
}

/** Santa hat drawn on the same 7×10 grid as PixelHuman (overlay) */
export function SantaHat({ frame }: { frame: 0 | 1 }) {
  const b = frame === 1 ? 0.25 : 0;
  const P = 4;
  return (
    <svg
      className="natal-hat"
      viewBox="0 0 28 40"
      shapeRendering="crispEdges"
      overflow="visible"
      aria-hidden="true"
    >
      <g transform={`translate(0 ${b * P})`}>
        <rect x={2 * P} y={-0.7 * P} width={2.8 * P} height={1.4 * P} fill="#e53950" />
        <rect x={0.9 * P} y={-1 * P} width={1.6 * P} height={0.9 * P} fill="#e53950" />
        <rect x={3.6 * P} y={-0.7 * P} width={1.2 * P} height={1.4 * P} fill="#b8283c" />
        <rect x={1.5 * P} y={0.6 * P} width={3.8 * P} height={0.65 * P} fill="#f2f0ff" />
        <rect x={0.2 * P} y={-0.6 * P} width={0.9 * P} height={0.9 * P} fill="#f2f0ff" />
      </g>
    </svg>
  );
}

/** blinking string lights stretched across the top of a card */
export function StringLights({ count = 18 }: { count?: number }) {
  const colors = ["#e53950", "#ffd95e", "#3be07e", "#42d9cf", "#ff4f9d", "#8d5dff"];
  return (
    <svg className="natal-lights" viewBox="0 0 1000 36" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 6 Q250 30 500 10 T1000 8" fill="none" stroke="#3a3348" strokeWidth="2" />
      {Array.from({ length: count }).map((_, i) => {
        const x = ((i + 0.5) * 1000) / count;
        /* follow the wire roughly */
        const t = x / 1000;
        const y = t < 0.5 ? 6 + 24 * Math.sin(t * 2 * Math.PI) * 0.6 + 4 : 10 - 4 * Math.sin((t - 0.5) * 2 * Math.PI);
        return (
          <rect
            key={i}
            className={`natal-lights__bulb natal-lights__bulb--${i % 3}`}
            x={x - 4}
            y={y + 2}
            width={8}
            height={11}
            rx={2}
            fill={colors[i % colors.length]}
          />
        );
      })}
    </svg>
  );
}

/** falling pixel snow (deterministic positions, CSS animated) */
export function Snow({ flakes = 36 }: { flakes?: number }) {
  return (
    <div className="natal-snow" aria-hidden="true">
      {Array.from({ length: flakes }).map((_, i) => {
        const left = (i * 37) % 100;
        const dur = 7 + ((i * 13) % 9);
        const delay = -((i * 29) % 16);
        const size = 2 + (i % 3);
        return (
          <span
            key={i}
            className="natal-snow__flake"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
