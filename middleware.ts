import { NextRequest, NextResponse } from "next/server";
import { NATAL_REVEAL_AT } from "@/lib/frutthonNatal";

/* ── Frutthon countdown lock ─────────────────────────────────
   Until the Christmas Frutthon starts, the whole site is the countdown:
   "/" serves the Frutthon page (whose full-screen gate shows the
   countdown) and every other page redirects to "/". The admin page and
   all APIs stay reachable. After the start nothing is touched, so the
   site goes back to normal on its own.

   Uses the server clock, so a visitor changing their device date can't
   get around it. Override with the FRUTTHON_GATE env var:
     "off" → open the site now (e.g. the stream starts early)
     "on"  → keep it locked even after the date (e.g. a delay) */

const REVEAL_MS = new Date(NATAL_REVEAL_AT).getTime();

function gateActive(): boolean {
  const override = process.env.FRUTTHON_GATE;
  if (override === "off") return false;
  if (override === "on") return true;
  return Date.now() < REVEAL_MS;
}

export function middleware(req: NextRequest) {
  if (!gateActive()) return NextResponse.next();

  const { pathname } = req.nextUrl;

  /* admin stays reachable (its APIs are excluded by the matcher) */
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return NextResponse.next();
  }

  /* the countdown is the homepage */
  if (pathname === "/") {
    const res = NextResponse.rewrite(new URL("/frutthon", req.url));
    res.headers.set("Cache-Control", "no-store");
    return res;
  }

  /* everything else goes to the countdown */
  const res = NextResponse.redirect(new URL("/", req.url), 307);
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  /* skip APIs, Next.js internals, and any file with an extension
     (icon.svg, images…) */
  matcher: ["/((?!api/|_next/|.*\\.[^/]+$).*)"],
};
