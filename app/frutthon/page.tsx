import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google";
import { NatalHero } from "@/components/natal/NatalHero";
import { NatalAdvent } from "@/components/natal/NatalAdvent";
import { NatalCalculator } from "@/components/natal/NatalCalculator";
import { NatalAgenda } from "@/components/natal/NatalAgenda";
import { NatalCitizens } from "@/components/natal/NatalCitizens";
import { NatalGate } from "@/components/natal/NatalGate";
import { NatalSocials } from "@/components/natal/NatalSocials";
import "@/components/natal/natal.css";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"], display: "swap" });

/* still sample data (lib/frutthonNatal.ts) until the live source is
   wired in — kept out of search engines until then */
export const metadata: Metadata = {
  title: "Frutthon de Natal",
  description: "A subathon de Natal da Fruttinha: timer ao vivo, metas, calculadora e agenda",
  robots: { index: false, follow: false },
};

export default function FrutthonPage() {
  return (
    <main className="app-shell natal-page">
      {/* covers everything until the Frutthon starts */}
      <NatalGate />

      <div className={`natal-proto ${pixelFont.className}`}>
        PROTÓTIPO · DADOS DE EXEMPLO · O TIMER SIMULA PRESENTES CHEGANDO
      </div>

      <div className="natal-topbar">
        <span className={`natal-topbar__brand ${pixelFont.className}`}>FRUTTHON DE NATAL</span>
        <NatalSocials compact />
      </div>

      <NatalHero />

      <nav className="natal-subnav" aria-label="Seções da Frutthon">
        <a href="#timer">Timer</a>
        <a href="#metas">Metas</a>
        <a href="#calculadora">Calculadora</a>
        <a href="#agenda">Agenda</a>
      </nav>

      <NatalAdvent />
      <NatalCalculator />
      <NatalAgenda />
      <NatalCitizens />
    </main>
  );
}
