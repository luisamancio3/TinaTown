"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Press_Start_2P } from "next/font/google";
import { PixelGift, StringLights } from "./NatalPixels";
import { MOCK_TIMER, NATAL_REVEAL_AT, NATAL_REVEAL_LABEL } from "@/lib/frutthonNatal";
import "./natal.css";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"], display: "swap" });

const pad = (n: number) => String(n).padStart(2, "0");

function clock(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(s / 86400))}:${pad(Math.floor((s % 86400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}

/**
 * Homepage banner for the Christmas Frutthon. Follows the real date:
 * before the start it counts down to it; once it starts it shows the
 * subathon timer (still sample data until the live source is wired).
 */
export function NatalBanner() {
  const [now, setNow] = useState<number | null>(null);
  const [liveDeadline, setLiveDeadline] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    setLiveDeadline(Date.now() + MOCK_TIMER.remainingMs);
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const start = new Date(NATAL_REVEAL_AT).getTime();
  const started = now !== null && now >= start;

  const time =
    now === null
      ? "--:--:--:--"
      : started
        ? clock((liveDeadline ?? now) - now)
        : clock(start - now);

  return (
    <Link href="/frutthon" className="natal-banner" aria-label="Frutthon de Natal: ver timer, metas e agenda">
      <StringLights count={16} />
      <div className="natal-banner__row">
        <PixelGift variant={started ? "open" : "locked"} size={52} />
        <span className="natal-banner__text">
          <span className={`natal-banner__sign ${pixelFont.className}`}>FRUTTHON DE NATAL</span>
          <span className="natal-banner__sub">
            {started ? (
              <>
                <span className="natal-live__dot" /> Ao vivo agora · cada sub adiciona tempo
              </>
            ) : (
              <>Começa {NATAL_REVEAL_LABEL} · timer, metas e agenda</>
            )}
          </span>
        </span>
        <span className="natal-banner__clockwrap">
          <span className="natal-banner__clocklabel">{started ? "tempo restante" : "começa em"}</span>
          <span className={`natal-banner__clock ${pixelFont.className}`}>{time}</span>
        </span>
        <span className="natal-banner__cta">{started ? "Ver timer →" : "Ver Frutthon →"}</span>
      </div>
    </Link>
  );
}
