import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5; // max 5 messages per 10 min per IP
}

const fail = (error: string, status: number, detail?: string) =>
  NextResponse.json(
    { ok: false, error, ...(detail ? { detail } : {}) },
    { status },
  );

export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
  const secret = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_SECRET;
  if (!url || !secret) {
    console.error(
      "[contact] GOOGLE_SCRIPT_URL or GOOGLE_SCRIPT_SECRET is not set",
    );
    return fail("not_configured", 500);
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return fail("rate_limited", 429);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("bad_json", 400);
  }

  // Bot check: a human needs more than 2 seconds to fill in the form.
  const elapsed = Number(body.elapsed ?? 0);
  if (!Number.isFinite(elapsed) || elapsed < 2000) return fail("too_fast", 400);

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (
    !name ||
    !message ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length > 5000
  ) {
    return fail("invalid", 400);
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, name, email, message }),
      redirect: "follow",
      cache: "no-store",
    });
    const text = await res.text();
    let data: { ok?: boolean; error?: string } = {};
    try {
      data = JSON.parse(text);
    } catch {
      /* not JSON */
    }

    if (!res.ok || data.ok !== true) {
      // Shows up in Vercel > Logs, so the real reason is never hidden.
      console.error(
        "[contact] Google script did not confirm the save",
        res.status,
        data.error ?? text.slice(0, 300),
      );
      return fail(
        "script_error",
        502,
        data.error ??
          (text.trim().startsWith("<")
            ? "Script returned a web page: set Access to 'Anyone' and use the /exec URL"
            : "Unexpected response"),
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] request to Google script failed", err);
    return fail("network", 502);
  }
}
