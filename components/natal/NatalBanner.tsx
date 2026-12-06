"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Press_Start_2P } from "next/font/google";
import { PixelGift, StringLights } from "./NatalPixels";
import { MOCK_TIMER } from "@/lib/frutthonNatal";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"], display: "swap" });

const pad = (n: number) => String(n).padStart(2, "0");

/** Homepage banner for the Christmas Frutthon (PROTOTYPE preview) */
export function NatalBanner() {
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    setDeadline(Date.now() + MOCK_TIMER.remainingMs);
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const s = deadline ? Math.max(0, Math.floor((deadline - now) / 1000)) : 0;
  const clock = deadline
    ? `${pad(Math.floor(s / 86400))}:${pad(Math.floor((s % 86400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`
    : "--:--:--:--";

  return (
    <Link href="#timer" className="natal-banner" aria-label="Frutthon de Natal: ver timer e metas">
      <StringLights count={16} />
      <div className="natal-banner__row">
        <PixelGift variant="open" size={52} />
        <span className="natal-banner__text">
          <span className={`natal-banner__sign ${pixelFont.className}`}>FRUTTHON DE NATAL</span>
          <span className="natal-banner__sub">
            <span className="natal-live__dot" /> Ao vivo agora · cada sub adiciona tempo
          </span>
        </span>
        <span className={`natal-banner__clock ${pixelFont.className}`}>{clock}</span>
        <span className="natal-banner__cta">Ver timer →</span>
      </div>
    </Link>
  );
}
