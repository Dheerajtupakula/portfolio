import { NextResponse } from "next/server";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5; // max 5 messages per 10 min per IP
}

export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
  const secret = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_SECRET;
  if (!url || !secret) {
    console.error(
      "Contact form: NEXT_PUBLIC_GOOGLE_SCRIPT_URL or NEXT_PUBLIC_GOOGLE_SCRIPT_SECRET is not set",
    );
    return NextResponse.json(
      { ok: false, error: "not_configured" },
      { status: 500 },
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip))
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 },
    );

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (body.website) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (
    !name ||
    !message ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length > 5000
  ) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, name, email, message }),
      redirect: "follow",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      console.error(
        "Contact form: Google script rejected the request",
        res.status,
        data,
      );
      return NextResponse.json({ ok: false }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form: request to Google script failed", err);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
