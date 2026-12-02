import "server-only";
import { site } from "@/config/site";
import { serviceLabel } from "@/config/services";
import { monthlyLabel, packageById, plans, setupLabel, type PlanId } from "@/config/pricing";
import type { EnquiryInput } from "./enquiry-schema";

const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export type EnquirySummary = { subject: string; rows: [string, string][]; replyTo: string; name: string };

/** Plan implied by the selected service, when the service maps to a package. */
const planForService = (service: string): PlanId | null =>
  service === "bookkeeping" ? "bookkeeping" : service === "bookkeeping-gst" ? "books-gst" : null;

export const summarise = (data: EnquiryInput): EnquirySummary => {
  const pkg = data.volume ? packageById(data.volume) : undefined;
  const plan = (data.plan || planForService(data.service)) as PlanId | null;
  const planName = plan ? plans.find((p) => p.id === plan)?.name : undefined;

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Business name", data.businessName || "Not provided"],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Service", serviceLabel(data.service)],
    ["Monthly transactions", pkg ? `${pkg.volumeLabel} (${pkg.name})` : data.volume === "unsure" ? "Not sure" : "Not provided"],
  ];
  if (pkg && plan) {
    const fee = pkg.monthly[plan] == null ? monthlyLabel(pkg, plan) : `${monthlyLabel(pkg, plan)} a month`;
    rows.push(["Indicative package", `${pkg.name}, ${planName}: ${fee}, setup ${setupLabel(pkg)}`]);
  }
  rows.push(["Requirement", data.message]);

  const tag = pkg ? ` (${pkg.name})` : "";
  return {
    subject: `Website enquiry: ${serviceLabel(data.service)}${tag} from ${data.name}`,
    replyTo: data.email,
    name: data.name,
    rows,
  };
};

const toHtml = (s: EnquirySummary) => `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#102c54">
<h2 style="margin:0 0 12px">${esc(s.subject)}</h2>
<table cellpadding="8" style="border-collapse:collapse;font-size:14px">
${s.rows
  .map(
    ([k, v]) =>
      `<tr><td style="border:1px solid #dfe5ec;font-weight:bold;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="border:1px solid #dfe5ec;white-space:pre-wrap">${esc(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="font-size:12px;color:#5b6b80">Indicative package figures are from the website price list, not a quotation. Submitted from ${esc(site.url)} on ${esc(new Date().toISOString())}</p>
</body></html>`;

const toText = (s: EnquirySummary) => `${s.subject}\n\n${s.rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;

const confirmationHtml = (s: EnquirySummary) => `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#102c54;line-height:1.6">
<p>Dear ${esc(s.name)},</p>
<p>Thank you for contacting ${esc(site.name)}. We have received your enquiry and will respond ${esc(site.responseTime)}.</p>
<p>If it is urgent, reach us on WhatsApp or by phone at ${esc(site.contact.phoneDisplay)}.</p>
<p>Regards,<br/>${esc(site.name)}</p>
</body></html>`;

export type DeliveryResult = { delivered: boolean; channel: string; error?: string };

async function sendResend(to: string, subject: string, html: string, text: string, replyTo?: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL || `${site.name} <website@decimerix.com>`,
      to: [to],
      subject,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

/**
 * Delivers an enquiry through every configured channel:
 *  1. Email via Resend (RESEND_API_KEY)
 *  2. Optional webhook (ENQUIRY_WEBHOOK_URL), e.g. Google Sheets, Zapier, Make or a CRM
 * Succeeds if at least one channel delivers.
 */
export async function deliverEnquiry(data: EnquiryInput): Promise<DeliveryResult> {
  const s = summarise(data);
  const delivered: string[] = [];
  const errors: string[] = [];

  if (process.env.RESEND_API_KEY) {
    try {
      await sendResend(process.env.ENQUIRY_TO_EMAIL || site.contact.email, s.subject, toHtml(s), toText(s), s.replyTo);
      delivered.push("email");
      if (process.env.SEND_CONFIRMATION_EMAIL === "true") {
        await sendResend(s.replyTo, `We have received your enquiry | ${site.name}`, confirmationHtml(s), "").catch((e) =>
          console.error("[enquiry] confirmation email failed", e),
        );
      }
    } catch (e) {
      errors.push(`email: ${(e as Error).message}`);
    }
  }

  if (process.env.ENQUIRY_WEBHOOK_URL) {
    try {
      const res = await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.ENQUIRY_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.ENQUIRY_WEBHOOK_SECRET } : {}),
        },
        body: JSON.stringify({ subject: s.subject, submittedAt: new Date().toISOString(), fields: Object.fromEntries(s.rows) }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`webhook responded ${res.status}`);
      delivered.push("webhook");
    } catch (e) {
      errors.push(`webhook: ${(e as Error).message}`);
    }
  }

  if (delivered.length) return { delivered: true, channel: delivered.join("+") };

  if (!process.env.RESEND_API_KEY && !process.env.ENQUIRY_WEBHOOK_URL) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] No delivery channel configured. Development log only:\n" + toText(s));
      return { delivered: true, channel: "dev-log" };
    }
    return { delivered: false, channel: "none", error: "No delivery channel configured" };
  }
  return { delivered: false, channel: "failed", error: errors.join("; ") };
}
