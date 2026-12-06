/* ── Frutthon de Natal — PROTOTYPE data ────────────────────────
   Sample data shaped like the reference site's /api/timer and
   /api/agenda, so the real source can be swapped in later without
   touching the components. Nothing here is live yet. */

export type EventStatus = "open" | "locked" | "reinforced";

export type AgendaEvent = {
  day: number;
  /** yyyy-mm-dd */
  date: string;
  status: EventStatus;
  /** only known once unlocked (the reference API hides it before) */
  title?: string;
  category?: string;
  guests?: string;
  note?: string;
};

/** Day #1 of the subathon */
export const NATAL_START = "2026-12-15";

/** until this moment the site shows only the countdown gate
    (fixed to Brasília time so every viewer flips at the same instant) */
export const NATAL_REVEAL_AT = "2026-12-15T21:00:00-03:00";
export const NATAL_REVEAL_LABEL = "15/12 · 21h (horário de Brasília)";

export const NATAL_AGENDA: AgendaEvent[] = [
  { day: 3, date: "2026-12-17", status: "open", title: "Repo com o chat", category: "Games", guests: "Chat" },
  { day: 5, date: "2026-12-19", status: "open", title: "Airbnb no RJ + convidados", category: "IRL" },
  {
    day: 11,
    date: "2026-12-25",
    status: "open",
    title: "Super Live Tinattal + Live Alcoólica",
    category: "Especial",
    note: "Personagem com decoração natalina",
  },
  { day: 17, date: "2026-12-31", status: "open", title: "Ano Novo Airbnb com amigos", category: "Especial", guests: "Amigos" },
  { day: 24, date: "2027-01-07", status: "locked" },
  { day: 30, date: "2027-01-13", status: "locked" },
  { day: 35, date: "2027-01-18", status: "locked" },
  { day: 40, date: "2027-01-23", status: "locked" },
  { day: 45, date: "2027-01-28", status: "locked" },
  { day: 49, date: "2027-02-01", status: "reinforced" },
  { day: 52, date: "2027-02-04", status: "reinforced" },
  { day: 60, date: "2027-02-12", status: "reinforced" },
  { day: 90, date: "2027-03-14", status: "reinforced" },
];

/* how much time each kind of support adds (minutes) */
export const RATES = {
  twitch: { realPerMinute: 1, subMinutes: 5 },
  kick: { realPerMinute: 1, subMinutes: 30 },
};

/* sample timer state: remaining time is measured from page load */
export const MOCK_TIMER = {
  remainingMs: ((9 * 24 + 4) * 60 + 12) * 60_000 + 37_000,
  addedMinutes: 1_284,
  lastIncrement: { minutes: 30, who: "Leas", source: "sub na Kick" },
};

/* fake support events the prototype plays now and then */
export const MOCK_SUPPORT = [
  { minutes: 5, who: "100cucharra", source: "sub na Twitch" },
  { minutes: 25, who: "Teixeira", source: "Pix de R$ 25" },
  { minutes: 30, who: "Felipe ipe", source: "sub na Kick" },
  { minutes: 10, who: "Lito", source: "Pix de R$ 10" },
  { minutes: 5, who: "Lamancio", source: "sub na Twitch" },
];

export const CATEGORY_COLOR: Record<string, string> = {
  Games: "#42d9cf",
  IRL: "#8d5dff",
  Especial: "#ffd95e",
};

export function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDayMonth(iso: string): string {
  const [, m, d] = iso.split("-");
  return `${d}/${m}`;
}

export function formatMinutes(total: number): string {
  if (total <= 0) return "+0 min";
  const days = Math.floor(total / 1440);
  const hours = Math.floor((total % 1440) / 60);
  const mins = total % 60;
  const parts: string[] = [];
  if (days) parts.push(`${days}d`);
  if (hours) parts.push(`${hours}h`);
  if (mins) parts.push(`${mins}min`);
  return `+${parts.join(" ")}`;
}
