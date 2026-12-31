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

type LocalSubscriber = {
  email: string;
  locale: string;
  createdAt: string;
};

const memorySubscribers = new Set<string>();

async function saveLocalSubscriber(
  email: string,
  locale: string,
): Promise<{ alreadySubscribed: boolean; savedLocally: boolean }> {
  const normalized = email.toLowerCase();
  if (memorySubscribers.has(normalized)) {
    return { alreadySubscribed: true, savedLocally: false };
  }

  try {
    const dir = path.join(process.cwd(), "data");
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, "newsletter-subscribers.json");
    let list: LocalSubscriber[] = [];
    try {
      const raw = await fs.readFile(file, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) list = parsed as LocalSubscriber[];
    } catch {
      list = [];
    }
    if (list.some((item) => item.email?.toLowerCase() === normalized)) {
      memorySubscribers.add(normalized);
      return { alreadySubscribed: true, savedLocally: false };
    }
    list.unshift({
      email: normalized,
      locale,
      createdAt: new Date().toISOString(),
    });
    await fs.writeFile(file, JSON.stringify(list, null, 2), "utf8");
    memorySubscribers.add(normalized);
    return { alreadySubscribed: false, savedLocally: true };
  } catch {
    memorySubscribers.add(normalized);
    return { alreadySubscribed: false, savedLocally: false };
  }
}

async function notifyOwner(email: string, locale: string, origin: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    const fromAddress =
      process.env.RESEND_FROM_EMAIL ||
      "Berat Aydın Blog <onboarding@resend.dev>";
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
          reply_to: email,
          subject: `[berataydin.com] Yeni Blog Abonesi: ${email}`,
          text: `Yeni blog yazıları bültenine yeni bir abone kaydoldu.\n\nE-posta: ${email}\nDil: ${locale}\nTarih: ${new Date().toISOString()}`,
        }),
      });
      if (res.ok) return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: `${origin}/blog`,
        },
        body: JSON.stringify({
          subscriber_email: email,
          locale,
          type: "Blog Bülteni Aboneliği (Yeni yazılar)",
          _subject: `[berataydin.com] Yeni Blog Abonesi: ${email}`,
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

  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const locale = String(body.locale ?? "tr").trim();

  if (!emailRegex.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: "invalid_email" },
      { status: 400 },
    );
  }

  const { alreadySubscribed, savedLocally } = await saveLocalSubscriber(
    email,
    locale,
  );
  if (alreadySubscribed) {
    return NextResponse.json({ ok: true, alreadySubscribed: true });
  }

  const origin =
    request.headers.get("origin") ||
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://berataydin.com";

  const notified = await notifyOwner(email, locale, origin);
  if (!notified) {
    return NextResponse.json({
      ok: savedLocally,
      alreadySubscribed: false,
      delivered: false,
      needsClientRelay: true,
      recipient: RECIPIENT_EMAIL,
    });
  }

  return NextResponse.json({
    ok: true,
    alreadySubscribed: false,
    delivered: true,
  });
}
