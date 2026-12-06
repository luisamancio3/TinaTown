"use client";

import { useEffect, useRef, useState } from "react";
import { Press_Start_2P } from "next/font/google";
import { PixelHuman, PixelCat } from "@/components/WalkingCharacters";
import { PixelGift, PixelTree, SantaHat, Snow, StringLights } from "./NatalPixels";
import { MOCK_SUPPORT, MOCK_TIMER, NATAL_AGENDA, formatMinutes } from "@/lib/frutthonNatal";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"], display: "swap" });

const SUPPORT_EVERY_MS = 12_000;

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(s / 86_400),
    h: Math.floor((s % 86_400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

type Support = { minutes: number; who: string; source: string };

export function NatalHero() {
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [added, setAdded] = useState(MOCK_TIMER.addedMinutes);
  const [last, setLast] = useState<Support>(MOCK_TIMER.lastIncrement);
  const [pop, setPop] = useState<{ id: number; text: string } | null>(null);
  const [focus, setFocus] = useState(false);
  const [frame, setFrame] = useState<0 | 1>(0);
  const supportIdx = useRef(0);

  /* clock (client only, avoids hydration mismatch) */
  useEffect(() => {
    setDeadline(Date.now() + MOCK_TIMER.remainingMs);
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    const f = setInterval(() => setFrame((x) => (x === 0 ? 1 : 0)), 320);
    return () => {
      clearInterval(t);
      clearInterval(f);
    };
  }, []);

  /* PROTOTYPE: fake support arriving now and then */
  useEffect(() => {
    const t = setInterval(() => {
      const s = MOCK_SUPPORT[supportIdx.current % MOCK_SUPPORT.length];
      supportIdx.current += 1;
      setDeadline((d) => (d === null ? d : d + s.minutes * 60_000));
      setAdded((a) => a + s.minutes);
      setLast(s);
      setPop({ id: Date.now(), text: `+${s.minutes} min · ${s.who}` });
    }, SUPPORT_EVERY_MS);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!pop) return;
    const t = setTimeout(() => setPop(null), 2600);
    return () => clearTimeout(t);
  }, [pop]);

  useEffect(() => {
    if (!focus) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFocus(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [focus]);

  const ready = deadline !== null;
  const t = split(ready ? deadline - now : 0);
  const unlocked = NATAL_AGENDA.filter((e) => e.status === "open").length;
  const total = NATAL_AGENDA.length;

  const digits: [string, string][] = [
    [ready ? pad(t.d) : "--", "dias"],
    [ready ? pad(t.h) : "--", "horas"],
    [ready ? pad(t.m) : "--", "min"],
    [ready ? pad(t.s) : "--", "seg"],
  ];

  return (
    <section className="natal-hero" id="timer">
      <StringLights count={22} />

      <div className="natal-hero__grid">
        {/* ── snowy scene ── */}
        <div className="natal-scene">
          <Snow />
          <div className="natal-scene__title">
            <span className={`natal-kicker ${pixelFont.className}`}>LIVE MARATONA · EDIÇÃO DE NATAL</span>
            <h1 className="natal-title">
              Frutthon
              <span className={`natal-title__sub ${pixelFont.className}`}>DE NATAL</span>
            </h1>
          </div>

          <div className="natal-scene__ground" aria-hidden="true">
            <div className="natal-scene__tree">
              <PixelTree size={132} />
            </div>
            <div className="natal-scene__gifts">
              <PixelGift variant="locked" color="#8d5dff" ribbon="#42d9cf" size={38} />
              <PixelGift variant="locked" color="#e53950" ribbon="#ffd95e" size={46} />
              <PixelGift variant="locked" color="#2e9e6a" ribbon="#ff4f9d" size={34} />
            </div>
            <div className="natal-scene__cast">
              <span className="natal-sprite natal-sprite--cat">
                <PixelCat frame={frame} />
              </span>
              <span className="natal-sprite natal-sprite--tina">
                <PixelHuman frame={frame} />
                <SantaHat frame={frame} />
              </span>
              <span className="natal-sprite natal-sprite--cat natal-sprite--flip">
                <PixelCat frame={frame === 0 ? 1 : 0} />
              </span>
            </div>
          </div>
        </div>

        {/* ── timer ── */}
        <div className="natal-timer">
          <div className="natal-timer__head">
            <span className={`natal-label ${pixelFont.className}`}>TEMPO RESTANTE</span>
            <span className={`natal-live ${pixelFont.className}`}>
              <span className="natal-live__dot" /> AO VIVO
            </span>
          </div>

          <div className="natal-digits">
            {digits.map(([v, label]) => (
              <div key={label} className="natal-digit">
                <span className={`natal-digit__value ${pixelFont.className}`}>{v}</span>
                <span className="natal-digit__label">{label}</span>
              </div>
            ))}
            {pop && (
              <span key={pop.id} className={`natal-pop ${pixelFont.className}`}>
                {pop.text}
              </span>
            )}
          </div>

          <button type="button" className="natal-btn" onClick={() => setFocus(true)}>
            ⛶ Modo foco
          </button>

          <div className="natal-stats">
            <div className="natal-stat">
              <span className="natal-stat__label">Tempo adicionado</span>
              <strong className={pixelFont.className}>{formatMinutes(added)}</strong>
            </div>
            <div className="natal-stat">
              <span className="natal-stat__label">Presentes abertos</span>
              <strong className={pixelFont.className}>
                {unlocked}/{total}
              </strong>
              <span className="natal-bar">
                <span className="natal-bar__fill" style={{ width: `${(unlocked / total) * 100}%` }} />
              </span>
            </div>
            <div className="natal-stat">
              <span className="natal-stat__label">Último acréscimo</span>
              <strong className={pixelFont.className}>+{last.minutes} min</strong>
              <span className="natal-stat__sub">
                {last.who} · {last.source}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── focus mode ── */}
      {focus && (
        <div className="natal-focus" role="dialog" aria-modal="true" aria-label="Modo foco do timer">
          <Snow flakes={60} />
          <button type="button" className={`natal-focus__close ${pixelFont.className}`} onClick={() => setFocus(false)}>
            ✕ SAIR
          </button>
          <span className={`natal-label ${pixelFont.className}`}>FRUTTHON DE NATAL · TEMPO RESTANTE</span>
          <div className="natal-focus__clock">
            {digits.map(([v, l], i) => (
              <span key={l} className="natal-focus__unit-wrap">
                <span className="natal-focus__unit">
                  <span className={pixelFont.className}>{v}</span>
                  <span className="natal-focus__label">{l}</span>
                </span>
                {i < 3 && <span className={`natal-focus__sep ${pixelFont.className}`}>:</span>}
              </span>
            ))}
          </div>
          {pop && (
            <span key={pop.id} className={`natal-pop natal-pop--focus ${pixelFont.className}`}>
              {pop.text}
            </span>
          )}
          <PixelTree size={90} />
        </div>
      )}
    </section>
  );
}
