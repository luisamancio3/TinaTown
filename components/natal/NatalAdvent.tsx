import { Press_Start_2P } from "next/font/google";
import { PixelGift } from "./NatalPixels";
import { CATEGORY_COLOR, NATAL_AGENDA, formatDayMonth, type EventStatus } from "@/lib/frutthonNatal";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"], display: "swap" });

const WRAP: { color: string; ribbon: string }[] = [
  { color: "#e53950", ribbon: "#ffd95e" },
  { color: "#2e9e6a", ribbon: "#ff4f9d" },
  { color: "#8d5dff", ribbon: "#42d9cf" },
  { color: "#ff4f9d", ribbon: "#f2f0ff" },
];

const STATUS_LABEL: Record<EventStatus, string> = {
  open: "Aberto",
  locked: "Embrulhado",
  reinforced: "Cadeado reforçado",
};

/** Subathon goals as an advent calendar of gifts */
export function NatalAdvent() {
  const nextLocked = NATAL_AGENDA.find((e) => e.status !== "open")?.day;

  return (
    <section className="panel natal-panel" id="metas">
      <div className="panel__head">
        <h2 className={`natal-heading ${pixelFont.className}`}>CALENDÁRIO DO ADVENTO</h2>
        <span className="chip">cada meta batida abre um presente</span>
      </div>

      <div className="natal-advent">
        {NATAL_AGENDA.map((ev, i) => {
          const wrap = WRAP[i % WRAP.length];
          const isNext = ev.day === nextLocked;
          const isXmas = ev.date === "2026-12-25";
          return (
            <article
              key={ev.day}
              className={`natal-gift natal-gift--${ev.status}${isNext ? " natal-gift--next" : ""}${isXmas ? " natal-gift--xmas" : ""}`}
            >
              {isNext && <span className={`natal-gift__flag ${pixelFont.className}`}>PRÓXIMO</span>}
              <div className="natal-gift__art">
                <PixelGift
                  variant={ev.status}
                  color={ev.status === "reinforced" ? "#4a4458" : wrap.color}
                  ribbon={ev.status === "reinforced" ? "#8f8aa3" : wrap.ribbon}
                  size={58}
                />
              </div>
              <span className={`natal-gift__day ${pixelFont.className}`}>
                DIA #{String(ev.day).padStart(2, "0")} · {formatDayMonth(ev.date)}
              </span>
              {ev.status === "open" ? (
                <>
                  <strong className="natal-gift__title">{ev.title}</strong>
                  <span className="natal-gift__meta">
                    {ev.category && (
                      <span className="natal-tag" style={{ color: CATEGORY_COLOR[ev.category] ?? "#b9b2d9" }}>
                        {ev.category}
                      </span>
                    )}
                    {ev.guests && <span>com {ev.guests}</span>}
                  </span>
                  {ev.note && <span className="natal-gift__note">✦ {ev.note}</span>}
                </>
              ) : (
                <>
                  <strong className="natal-gift__title natal-gift__title--secret">
                    {ev.status === "reinforced" ? "Surpresa trancada" : "Surpresa"}
                  </strong>
                  <span className="natal-gift__meta">{STATUS_LABEL[ev.status]}</span>
                </>
              )}
            </article>
          );
        })}
      </div>

      <div className="natal-legend">
        <span><i className="natal-legend__dot natal-legend__dot--open" /> Aberto</span>
        <span><i className="natal-legend__dot natal-legend__dot--locked" /> Embrulhado</span>
        <span><i className="natal-legend__dot natal-legend__dot--reinforced" /> Cadeado reforçado</span>
      </div>
    </section>
  );
}
