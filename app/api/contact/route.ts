import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

const RECIPIENT_EMAIL =
  process.env.CONTACT_TO_EMAIL || "berataydiniletisim@gmail.com";

const rateWindowMs = 60_000;
const maxRequestsPerWindow = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + rateWindowMs });
    return true;
  }
  if (entry.count >= maxRequestsPerWindow) return false;
  entry.count += 1;
  return true;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function persistLocally(record: Record<string, unknown>): Promise<boolean> {
  try {
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, "contact-messages.json");
    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(file, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.unshift(record);
    await fs.writeFile(file, JSON.stringify(existing.slice(0, 500), null, 2), "utf8");
    return true;
  } catch {
    // Serverless read-only filesystem: safe no-op
    return false;
  }
}

async function sendViaResend(payload: {
  name: string;
  email: string;
  topic: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  const fromAddress =
    process.env.RESEND_FROM_EMAIL || "Berat Aydın Portfolio <onboarding@resend.dev>";

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;padding:24px;background:#0b0c0e;color:#f4f4f5;border-radius:12px;border:1px solid #222228">
      <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#a9d8ee">berataydin.com — İletişim Formu</p>
      <h2 style="margin:0 0 16px;font-size:20px;color:#ffffff">${escapeHtml(payload.topic)}</h2>
      <p style="margin:0 0 8px;font-size:14px;color:#d4d4d8"><strong>Gönderen:</strong> ${escapeHtml(payload.name)} (${escapeHtml(payload.email)})</p>
      <div style="margin-top:16px;padding:16px;background:#121317;border-radius:8px;border:1px solid #23252c;font-size:14px;line-height:1.65;white-space:pre-wrap;color:#e4e4e7">${escapeHtml(payload.message)}</div>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [RECIPIENT_EMAIL],
        reply_to: payload.email,
        subject: `[berataydin.com] ${payload.topic} — ${payload.name}`,
        html,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function sendViaFormSubmit(
  payload: {
    name: string;
    email: string;
    topic: string;
    message: string;
  },
  origin: string,
) {
  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: `${origin}/contact`,
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          topic: payload.topic,
          message: payload.message,
          _replyto: payload.email,
          _subject: `[berataydin.com] ${payload.topic} — ${payload.name}`,
          _template: "table",
          _captcha: "false",
        }),
      },
    );
    if (!res.ok) return false;
    const data = (await res.json().catch(() => null)) as {
      success?: boolean | string;
    } | null;
    return data?.success === true || data?.success === "true";
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 },
    );
  }

  // Honeypot check
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const topic = String(body.topic ?? "").trim();
  const message = String(body.message ?? "").trim();
  const locale = String(body.locale ?? "tr").trim();

  if (
    name.length < 2 ||
    name.length > 120 ||
    !emailRegex.test(email) ||
    email.length > 160 ||
    topic.length < 2 ||
    topic.length > 120 ||
    message.length < 5 ||
    message.length > 4000
  ) {
    return NextResponse.json(
      { ok: false, error: "validation_failed" },
      { status: 400 },
    );
  }

  const createdAt = new Date().toISOString();
  const savedLocally = await persistLocally({
    name,
    email,
    topic,
    message,
    locale,
    recipient: RECIPIENT_EMAIL,
    createdAt,
  });

  const origin =
    request.headers.get("origin") ||
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://berataydin.com";

  const sentResend = await sendViaResend({ name, email, topic, message });
  const sentRelay = sentResend
    ? false
    : await sendViaFormSubmit({ name, email, topic, message }, origin);

  if (!sentResend && !sentRelay) {
    if (savedLocally) {
      return NextResponse.json({
        ok: true,
        delivered: false,
        needsClientRelay: true,
        recipient: RECIPIENT_EMAIL,
      });
    }
    return NextResponse.json({
      ok: false,
      error: "needs_client_relay",
      needsClientRelay: true,
      recipient: RECIPIENT_EMAIL,
    });
  }

  return NextResponse.json({
    ok: true,
    delivered: true,
  });
}
