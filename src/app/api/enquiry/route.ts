import { NextResponse, type NextRequest } from "next/server";
import { enquirySchema, fieldErrors } from "@/lib/enquiry-schema";
import { deliverEnquiry } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";
import { site } from "@/config/site";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_MS = 3_000; // forms submitted faster than this are treated as bots

const fallback = `Please email us at ${site.contact.email} or WhatsApp ${site.contact.phoneDisplay}.`;

function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non browser clients; other checks still apply
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ ok: false, message: "Request origin not allowed." }, { status: 403 });
  }
  if (!(req.headers.get("content-type") || "").includes("application/json")) {
    return NextResponse.json({ ok: false, message: "Unsupported content type." }, { status: 415 });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const limit = rateLimit(`enquiry:${ip}`);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, message: `Too many submissions. Please try again in a few minutes. ${fallback}` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, message: "Submission is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    // Honeypot filled: pretend success so bots learn nothing.
    if (errors.company_website) return NextResponse.json({ ok: true, message: "Thank you." });
    return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const { startedAt } = parsed.data;
  if (typeof startedAt === "number" && Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true, message: "Thank you." });
  }

  const result = await deliverEnquiry(parsed.data);
  if (!result.delivered) {
    console.error("[enquiry] delivery failed", result.error);
    return NextResponse.json(
      { ok: false, message: `We could not send your enquiry right now. ${fallback}` },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: `Thank you. Your enquiry has been received and our team will respond ${site.responseTime}.`,
  });
}

export function GET() {
  return NextResponse.json({ ok: false, message: "Method not allowed." }, { status: 405, headers: { Allow: "POST" } });
}
