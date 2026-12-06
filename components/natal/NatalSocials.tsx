/* ── Fruttinha's socials, as pixel-art icons ─────────────── */

export const SOCIALS = {
  instagram: "https://www.instagram.com/fruttinha/",
  x: "https://x.com/fruttinha",
  youtube: "https://www.youtube.com/@fruttinha",
  twitch: "https://www.twitch.tv/fruttinhaa",
  kick: "https://kick.com/afruttinha",
};

function Icon({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg
      className="natal-social__icon"
      width="18"
      height="18"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <Icon label="Instagram">
      <path
        d="M2 1h8v1H2zM2 10h8v1H2zM1 2h1v8H1zM10 2h1v8h-1zM5 4h2v1H5zM4 5h1v2H4zM7 5h1v2H7zM5 7h2v1H5zM8 3h1v1H8z"
        fill="currentColor"
      />
    </Icon>
  );
}

export function XIcon() {
  const thick = Array.from({ length: 10 }, (_, i) => `M${1 + i} ${1 + i}h2v1h-2z`).join("");
  const thin = Array.from({ length: 10 }, (_, i) => `M${10 - i} ${1 + i}h1v1h-1z`).join("");
  return (
    <Icon label="X (Twitter)">
      <path d={thick + thin} fill="currentColor" />
    </Icon>
  );
}

export function YouTubeIcon() {
  return (
    <Icon label="YouTube">
      <path d="M2 2h8v1H2zM1 3h10v6H1zM2 9h8v1H2z" fill="#ff3b3b" />
      <path d="M5 4h1v4H5zM6 5h1v2H6z" fill="#fff" />
    </Icon>
  );
}

export function TwitchIcon() {
  return (
    <Icon label="Twitch">
      <path d="M2 1h9v7h-1v1H9v1H6v1H5v-1H2z" fill="#9146ff" />
      <path d="M6 3h1v3H6zM8 3h1v3H8z" fill="#fff" />
    </Icon>
  );
}

export function KickIcon() {
  return (
    <Icon label="Kick">
      <path d="M2 1h3v10H2zM5 4h1v4H5zM6 3h2v2H6zM8 1h2v2H8zM6 7h2v2H6zM8 9h2v2H8z" fill="#53fc18" />
    </Icon>
  );
}

/** icon row (Instagram, X, YouTube) + "watch live" buttons (Twitch, Kick) */
export function NatalSocials({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`natal-socials${compact ? " natal-socials--compact" : ""}`}>
      <a className="natal-social" href={SOCIALS.instagram} target="_blank" rel="noreferrer" title="Instagram">
        <InstagramIcon />
      </a>
      <a className="natal-social" href={SOCIALS.x} target="_blank" rel="noreferrer" title="X (Twitter)">
        <XIcon />
      </a>
      <a className="natal-social" href={SOCIALS.youtube} target="_blank" rel="noreferrer" title="YouTube">
        <YouTubeIcon />
      </a>
      <a className="natal-watch natal-watch--twitch" href={SOCIALS.twitch} target="_blank" rel="noreferrer">
        <TwitchIcon />
        <span>Assista na Twitch</span>
      </a>
      <a className="natal-watch natal-watch--kick" href={SOCIALS.kick} target="_blank" rel="noreferrer">
        <KickIcon />
        <span>Assista na Kick</span>
      </a>
    </div>
  );
}
