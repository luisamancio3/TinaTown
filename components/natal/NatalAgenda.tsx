"use client";

import { useEffect, useState } from "react";
import { Press_Start_2P } from "next/font/google";
import { PixelGift } from "./NatalPixels";
import {
  CATEGORY_COLOR,
  NATAL_AGENDA,
  NATAL_START,
  formatDayMonth,
  type AgendaEvent,
} from "@/lib/frutthonNatal";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"], display: "swap" });

const MONTHS = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];
const WEEKDAYS = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"];

/* months the subathon spans: Dec 2026 → Mar 2027 */
const SPAN: [number, number][] = [
  [2026, 11],
  [2027, 0],
  [2027, 1],
  [2027, 2],
];

const iso = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

function EventChip({ ev }: { ev: AgendaEvent }) {
  return (
    <span className={`natal-chip natal-chip--${ev.status}`}>
      <span className="natal-chip__day">
        {ev.status === "open" ? "🎁" : ev.status === "locked" ? "🔒" : "⛓"} DIA #{ev.day}
      </span>
      <span className="natal-chip__title">{ev.status === "open" ? ev.title : "Surpresa"}</span>
    </span>
  );
}

export function NatalAgenda() {
  const [view, setView] = useState<"calendar" | "timeline">("calendar");
  const [monthIdx, setMonthIdx] = useState(0);
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const d = new Date();
    setToday(iso(d.getFullYear(), d.getMonth(), d.getDate()));
  }, []);

  const [year, month] = SPAN[monthIdx];
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7; /* monday-first */
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const byDate = new Map(NATAL_AGENDA.map((e) => [e.date, e]));
  const unlocked = NATAL_AGENDA.filter((e) => e.status === "open").length;
  const upcoming = NATAL_AGENDA.filter((e) => e.status !== "open").slice(0, 3);

  return (
    <section className="natal-agenda" id="agenda">
      <div className="natal-agenda__head">
        <h2 className={`natal-heading ${pixelFont.className}`}>AGENDA DE LIVES</h2>
        <div className="natal-toggle" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={view === "calendar"}
            className={view === "calendar" ? "is-active" : ""}
            onClick={() => setView("calendar")}
          >
            ▦ Calendário
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "timeline"}
            className={view === "timeline" ? "is-active" : ""}
            onClick={() => setView("timeline")}
          >
            ☷ Linha do tempo
          </button>
        </div>
      </div>

      <div className="natal-agenda__grid">
        <div className="panel natal-panel natal-agenda__main">
          {view === "calendar" ? (
            <>
              <div className="natal-cal__head">
                <div>
                  <span className={`natal-label ${pixelFont.className}`}>CALENDÁRIO</span>
                  <h3 className="natal-cal__month">
                    {MONTHS[month]} de {year}
                  </h3>
                </div>
                <div className="natal-cal__nav">
                  <button
                    type="button"
                    aria-label="Mês anterior"
                    disabled={monthIdx === 0}
                    onClick={() => setMonthIdx((i) => Math.max(0, i - 1))}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Próximo mês"
                    disabled={monthIdx === SPAN.length - 1}
                    onClick={() => setMonthIdx((i) => Math.min(SPAN.length - 1, i + 1))}
                  >
                    ›
                  </button>
                </div>
              </div>

              <div className="natal-cal">
                {WEEKDAYS.map((w) => (
                  <span key={w} className={`natal-cal__weekday ${pixelFont.className}`}>
                    {w}
                  </span>
                ))}
                {cells.map((day, i) => {
                  if (day === null) return <span key={i} className="natal-cal__cell natal-cal__cell--empty" />;
                  const key = iso(year, month, day);
                  const ev = byDate.get(key);
                  const isXmas = key === "2026-12-25";
                  const isStart = key === NATAL_START;
                  return (
                    <div
                      key={i}
                      className={`natal-cal__cell${key === today ? " natal-cal__cell--today" : ""}${isXmas ? " natal-cal__cell--xmas" : ""}`}
                    >
                      <span className="natal-cal__num">
                        {String(day).padStart(2, "0")}
                        {isXmas && <span className="natal-cal__star">★</span>}
                      </span>
                      {isStart && <span className="natal-cal__start">início</span>}
                      {ev && <EventChip ev={ev} />}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <span className={`natal-label ${pixelFont.className}`}>AGENDA COMPLETA</span>
              <h3 className="natal-cal__month">Linha do tempo</h3>
              <ol className="natal-timeline">
                {NATAL_AGENDA.map((ev) => (
                  <li key={ev.day} className={`natal-timeline__row natal-timeline__row--${ev.status}`}>
                    <span className={`natal-timeline__date ${pixelFont.className}`}>{formatDayMonth(ev.date)}</span>
                    <span className="natal-timeline__icon">
                      <PixelGift
                        variant={ev.status}
                        color={ev.status === "reinforced" ? "#4a4458" : "#e53950"}
                        ribbon={ev.status === "reinforced" ? "#8f8aa3" : "#ffd95e"}
                        size={30}
                      />
                    </span>
                    <span className="natal-timeline__body">
                      <strong>{ev.status === "open" ? ev.title : "Surpresa"}</strong>
                      <span>
                        DIA #{ev.day}
                        {ev.category && (
                          <>
                            {" · "}
                            <span style={{ color: CATEGORY_COLOR[ev.category] }}>{ev.category}</span>
                          </>
                        )}
                        {ev.note && ` · ${ev.note}`}
                      </span>
                    </span>
                    <span className="natal-timeline__status">
                      {ev.status === "open" ? "Aberto" : ev.status === "locked" ? "Embrulhado" : "Cadeado reforçado"}
                    </span>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>

        <aside className="natal-agenda__side">
          <div className="panel natal-panel">
            <span className={`natal-label ${pixelFont.className}`}>PRESENTES ABERTOS</span>
            <div className={`natal-side__big ${pixelFont.className}`}>
              {unlocked}
              <span>/ {NATAL_AGENDA.length}</span>
            </div>
            <span className="natal-bar natal-bar--wide">
              <span className="natal-bar__fill" style={{ width: `${(unlocked / NATAL_AGENDA.length) * 100}%` }} />
            </span>
          </div>

          <div className="panel natal-panel">
            <span className={`natal-label ${pixelFont.className}`}>PRÓXIMOS MARCOS</span>
            <ul className="natal-milestones">
              {upcoming.map((ev) => (
                <li key={ev.day}>
                  <span className={`natal-milestones__date ${pixelFont.className}`}>{formatDayMonth(ev.date)}</span>
                  <span>
                    <strong>DIA #{ev.day} · Surpresa</strong>
                    <span>{ev.status === "locked" ? "🔒 Embrulhado" : "⛓ Cadeado reforçado"}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

