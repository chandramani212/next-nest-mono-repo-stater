import "server-only";
import { connection } from "next/server";
import type { Link } from "@repo/backend/links/entities/link.entity";

const API_URL = process.env.API_URL ?? "http://localhost:3001";

export type LinksResult =
  { ok: true; links: Link[] } | { ok: false; error: string; apiUrl: string };

/** Fetch links from the NestJS API at request time. Never throws. */
export async function getLinks(): Promise<LinksResult> {
  // Render per request: the API isn"t available at build time, and links change at runtime.
  await connection();

  try {
    const res = await fetch(`${API_URL}/links`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) {
      return { ok: false, error: `API responded with ${res.status}`, apiUrl: API_URL };
    }
    return { ok: true, links: (await res.json()) as Link[] };
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    return { ok: false, error: `Could not reach the API (${reason})`, apiUrl: API_URL };
  }
}
