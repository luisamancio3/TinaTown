"use client";

import { useState } from "react";
import { Press_Start_2P } from "next/font/google";
import { RATES, formatMinutes } from "@/lib/frutthonNatal";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"], display: "swap" });

function toNumber(v: string): number {
  const n = parseFloat(v.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function Field({
  label,
  hint,
  prefix,
  value,
  onChange,
  minutes,
  placeholder,
}: {
  label: string;
  hint: string;
  prefix?: string;
  value: string;
  onChange: (v: string) => void;
  minutes: number;
  placeholder: string;
}) {
  return (
    <label className="natal-field">
      <span className="natal-field__label">{label}</span>
      <span className="natal-field__hint">{hint}</span>
      <span className="natal-field__row">
        {prefix && <span className="natal-field__prefix">{prefix}</span>}
        <input
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.,]/g, ""))}
        />
        <span className={`natal-field__out ${pixelFont.className}`}>{formatMinutes(minutes)}</span>
      </span>
    </label>
  );
}

export function NatalCalculator() {
  const [twReais, setTwReais] = useState("");
  const [twSubs, setTwSubs] = useState("");
  const [kkReais, setKkReais] = useState("");
  const [kkSubs, setKkSubs] = useState("");

  const twR = Math.floor(toNumber(twReais) * RATES.twitch.realPerMinute);
  const twS = Math.floor(toNumber(twSubs)) * RATES.twitch.subMinutes;
  const kkR = Math.floor(toNumber(kkReais) * RATES.kick.realPerMinute);
  const kkS = Math.floor(toNumber(kkSubs)) * RATES.kick.subMinutes;
  const total = twR + twS + kkR + kkS;

  return (
    <section className="panel natal-panel" id="calculadora">
      <div className="panel__head">
        <h2 className={`natal-heading ${pixelFont.className}`}>QUANTO TEMPO SEU PRESENTE ADICIONA?</h2>
      </div>

      <div className="natal-calc">
        <div className="natal-calc__col natal-calc__col--twitch">
          <span className={`natal-platform ${pixelFont.className}`}>TWITCH</span>
          <Field
            label="Valor em reais"
            hint={`R$ 1 = ${RATES.twitch.realPerMinute} minuto`}
            prefix="R$"
            value={twReais}
            onChange={setTwReais}
            minutes={twR}
            placeholder="0,00"
          />
          <Field
            label="Subs Tier 1"
            hint={`1 sub = ${RATES.twitch.subMinutes} minutos`}
            value={twSubs}
            onChange={setTwSubs}
            minutes={twS}
            placeholder="0"
          />
        </div>

        <div className="natal-calc__col natal-calc__col--kick">
          <span className={`natal-platform ${pixelFont.className}`}>KICK</span>
          <Field
            label="Valor em reais"
            hint={`R$ 1 = ${RATES.kick.realPerMinute} minuto`}
            prefix="R$"
            value={kkReais}
            onChange={setKkReais}
            minutes={kkR}
            placeholder="0,00"
          />
          <Field
            label="Subs"
            hint={`1 sub = ${RATES.kick.subMinutes} minutos`}
            value={kkSubs}
            onChange={setKkSubs}
            minutes={kkS}
            placeholder="0"
          />
        </div>

        <div className="natal-calc__total">
          <span className="natal-calc__total-label">Seu presente adiciona</span>
          <strong className={`natal-calc__total-value ${pixelFont.className}`}>{formatMinutes(total)}</strong>
          <span className="natal-calc__total-hint">Simulação: não altera o timer.</span>
        </div>
      </div>
    </section>
  );
}
