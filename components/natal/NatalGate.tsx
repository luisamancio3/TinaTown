"use client";

import { useEffect, useState } from "react";
import { Press_Start_2P } from "next/font/google";
import { PixelHuman, PixelCat } from "@/components/WalkingCharacters";
import { PixelGift, PixelTree, SantaHat, Snow, StringLights } from "./NatalPixels";
import { NatalSocials } from "./NatalSocials";
import { NATAL_REVEAL_AT, NATAL_REVEAL_LABEL } from "@/lib/frutthonNatal";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"], display: "swap" });

const pad = (n: number) => String(n).padStart(2, "0");
const REVEAL_ANIM_MS = 1400;

type Phase = "pending" | "waiting" | "revealing" | "open";

/**
 * Full-screen countdown that covers the whole page until the Frutthon
 * starts. It is rendered on the server too, so the page never flashes
 * before the gate appears; on the client it either counts down or, if
 * the moment already passed, gets out of the way.
 */
export function NatalGate() {
  const [phase, setPhase] = useState<Phase>("pending");
  const [target, setTarget] = useState(() => new Date(NATAL_REVEAL_AT).getTime());
  const [now, setNow] = useState(0);
  const [frame, setFrame] = useState<0 | 1>(0);

  useEffect(() => {
    /* PROTOTYPE: ?gate=off skips it, ?gate=10 opens it in 10 seconds */
    const param = new URLSearchParams(window.location.search).get("gate");
    let t = target;
    if (param === "off") t = 0;
    else if (param && /^\d+$/.test(param)) t = Date.now() + Number(param) * 1000;
    setTarget(t);
    setNow(Date.now());
    setPhase(Date.now() >= t ? "open" : "waiting");

    const tick = setInterval(() => setNow(Date.now()), 1000);
    const walk = setInterval(() => setFrame((f) => (f === 0 ? 1 : 0)), 320);
    return () => {
      clearInterval(tick);
      clearInterval(walk);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* countdown reached zero: start the reveal... */
  useEffect(() => {
    if (phase === "waiting" && now >= target) setPhase("revealing");
  }, [now, target, phase]);

  /* ...and remove the gate once the fade-out has played. Its own effect,
     so the phase change above can't cancel this timer. */
  useEffect(() => {
    if (phase !== "revealing") return;
    const t = setTimeout(() => setPhase("open"), REVEAL_ANIM_MS);
    return () => clearTimeout(t);
  }, [phase]);

  /* the page underneath must not scroll while the gate is up */
  useEffect(() => {
    if (phase === "open") {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  if (phase === "open") return null;

  const s = phase === "pending" ? 0 : Math.max(0, Math.floor((target - now) / 1000));
  const known = phase !== "pending";
  const units: [string, string][] = [
    [known ? pad(Math.floor(s / 86400)) : "--", "dias"],
    [known ? pad(Math.floor((s % 86400) / 3600)) : "--", "horas"],
    [known ? pad(Math.floor((s % 3600) / 60)) : "--", "min"],
    [known ? pad(s % 60) : "--", "seg"],
  ];

  return (
    <div
      className={`natal-gate${phase === "revealing" ? " natal-gate--revealing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Contagem regressiva para a Frutthon de Natal"
    >
      <StringLights count={24} />
      <Snow flakes={70} />

      <div className="natal-gate__content">
        <div className={`natal-gate__proto ${pixelFont.className}`}>
          PROTÓTIPO · <a href="?gate=10">ver a abertura em 10s</a> · <a href="?gate=off">pular</a>
        </div>
        <span className={`natal-kicker ${pixelFont.className}`}>LIVE MARATONA · EDIÇÃO DE NATAL</span>
        <h1 className="natal-title natal-gate__title">
          Frutthon
          <span className={`natal-title__sub ${pixelFont.className}`}>DE NATAL</span>
        </h1>

        <span className={`natal-label natal-gate__label ${pixelFont.className}`}>COMEÇA EM</span>
        <div className="natal-focus__clock natal-gate__clock">
          {units.map(([v, l], i) => (
            <span key={l} className="natal-focus__unit-wrap">
              <span className="natal-focus__unit">
                <span className={pixelFont.className}>{v}</span>
                <span className="natal-focus__label">{l}</span>
              </span>
              {i < 3 && <span className={`natal-focus__sep ${pixelFont.className}`}>:</span>}
            </span>
          ))}
        </div>
        <span className="natal-gate__when">{NATAL_REVEAL_LABEL}</span>

        <NatalSocials />
      </div>

      <div className="natal-gate__scene" aria-hidden="true">
        <span className="natal-sprite natal-sprite--cat">
          <PixelCat frame={frame} />
        </span>
        <span className="natal-sprite natal-sprite--tina natal-gate__tina">
          <PixelHuman frame={frame} />
          <SantaHat frame={frame} />
        </span>
        <span className="natal-gate__gifts">
          <PixelGift variant="locked" color="#e53950" ribbon="#ffd95e" size={40} />
          <PixelGift variant="locked" color="#8d5dff" ribbon="#42d9cf" size={32} />
        </span>
        <PixelTree size={110} />
        <span className="natal-sprite natal-sprite--cat natal-sprite--flip">
          <PixelCat frame={frame === 0 ? 1 : 0} />
        </span>
      </div>
      <div className="natal-gate__ground" />
    </div>
  );
}
