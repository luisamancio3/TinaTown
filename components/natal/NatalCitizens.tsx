"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Press_Start_2P } from "next/font/google";
import { PixelHuman, PixelCat, PixelDog } from "@/components/WalkingCharacters";
import { SantaHat, Snow } from "./NatalPixels";
import { deriveCharacterColors, type Accessory, type HairStyle, type Pet } from "@/lib/colors";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"], display: "swap" });

type Citizen = {
  id: string;
  name: string;
  skin: string;
  hair: string;
  shirt: string;
  pants: string;
  eye?: string;
  hairStyle?: HairStyle;
  accessory?: Accessory;
  pet?: Pet;
  petColor?: string;
  pending?: boolean;
};

/** the town's real citizens, dressed for Christmas */
export function NatalCitizens() {
  const [citizens, setCitizens] = useState<Citizen[]>([]);
  const [frame, setFrame] = useState<0 | 1>(0);

  useEffect(() => {
    fetch("/api/characters")
      .then((r) => r.json())
      .then((d) => setCitizens((d.characters || []).filter((c: Citizen) => !c.pending)))
      .catch(() => {});
    const t = setInterval(() => setFrame((f) => (f === 0 ? 1 : 0)), 320);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="panel natal-panel natal-citizens">
      <div className="panel__head">
        <h2 className={`natal-heading ${pixelFont.className}`}>CIDADÃOS DE NATAL</h2>
        <span className="chip">{citizens.length + 1} de gorro</span>
      </div>
      <p className="natal-citizens__hint">
        Durante a Frutthon, toda a TinaTown entra no clima: cada cidadão ganha um gorro de Natal.
      </p>

      <div className="natal-citizens__stage">
        <Snow flakes={24} />
        <div className="natal-citizens__row">
          <span className="natal-citizen natal-citizen--tina">
            <span className="natal-citizen__sprite">
              <span className="natal-citizen__body">
                <PixelHuman frame={frame} />
                <SantaHat frame={frame} />
              </span>
            </span>
            <span className={`natal-citizen__name ${pixelFont.className}`}>Fruttinha</span>
          </span>
          {citizens.map((c, i) => {
            const f = ((frame + i) % 2) as 0 | 1;
            return (
              <span key={c.id} className="natal-citizen">
                <span className="natal-citizen__sprite">
                  {c.pet && c.pet !== "nenhum" && (
                    <span className="natal-citizen__pet">
                      {c.pet === "gato" ? (
                        <PixelCat frame={f} color={c.petColor} />
                      ) : (
                        <PixelDog frame={f} color={c.petColor} />
                      )}
                    </span>
                  )}
                  <span className="natal-citizen__body">
                    <PixelHuman
                      frame={f}
                      colors={deriveCharacterColors(c)}
                      hairStyle={c.hairStyle || "longo"}
                      accessory={c.accessory || "nenhum"}
                    />
                    <SantaHat frame={f} />
                  </span>
                </span>
                <span className={`natal-citizen__name ${pixelFont.className}`}>{c.name}</span>
              </span>
            );
          })}
        </div>
        <div className="natal-citizens__ground" />
      </div>

      <Link href="/personagem" className="natal-citizens__cta">
        Ainda não mora na cidade? Crie seu personagem e ganhe seu gorro →
      </Link>
    </section>
  );
}
