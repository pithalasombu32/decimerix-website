import "server-only";
import { site } from "@/config/site";
import { serviceOptions } from "@/config/services";
import { engagementCategory, tierForBand, volumeBands } from "@/config/pricing";
import type { EnquiryInput } from "./enquiry-schema";

const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const serviceLabel = (id: string) => serviceOptions.find((s) => s.value === id)?.label ?? id;

export type EnquirySummary = { subject: string; rows: [string, string][]; replyTo: string; name: string };

export const summarise = (data: EnquiryInput): EnquirySummary => {
  if (data.type === "contact") {
    return {
      subject: `Website enquiry: ${serviceLabel(data.service)} from ${data.name}`,
      replyTo: data.email,
      name: data.name,
      rows: [
        ["Enquiry type", "Contact form"],
        ["Name", data.name],
        ["Business name", data.businessName || "Not provided"],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Service", serviceLabel(data.service)],
        ["Requirement", data.message],
      ],
    };
  }
  const tier = tierForBand(data.volume);
  const category = engagementCategory({
    bankAccounts: data.bankAccounts,
    gstRegistrations: data.gstRegistrations,
    branches: data.branches,
    inventory: data.inventory,
    payroll: data.payroll,
    services: data.services,
    reportingFrequency: data.reportingFrequency,
  });
  const band = volumeBands.find((b) => b.value === data.volume)?.label ?? data.volume;
  return {
    subject: `Quote request: ${data.businessName} (${tier.name} tier, ${category.label})`,
    replyTo: data.email,
    name: data.name,
    rows: [
      ["Enquiry type", "Pricing calculator quote request"],
      ["Business name", data.businessName],
      ["Contact person", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Business type", data.businessType],
      ["Monthly transactions", band],
      ["Indicative tier", tier.name],
      ["Engagement category", `${category.label} (complexity score ${category.score})`],
      ["Bank accounts", String(data.bankAccounts)],
      ["GST registrations", String(data.gstRegistrations)],
      ["Branches or locations", String(data.branches)],
      ["Accounting software", data.software],
      ["Inventory accounting", data.inventory ? "Required" : "Not required"],
      ["Payroll support", data.payroll ? "Required" : "Not required"],
      ["Reporting", data.reportingFrequency],
      ["Services selected", data.services.map(serviceLabel).join(", ")],
      ["Additional requirements", data.notes || "None"],
    ],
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
<p style="font-size:12px;color:#5b6b80">Submitted from ${esc(site.url)} on ${esc(new Date().toISOString())}</p>
</body></html>`;

const toText = (s: EnquirySummary) => `${s.subject}\n\n${s.rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;

const confirmationHtml = (s: EnquirySummary) => `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#102c54;line-height:1.6">
<p>Dear ${esc(s.name)},</p>
<p>Thank you for contacting ${esc(site.name)}. We have received your enquiry and a member of our team will respond ${esc(site.responseTime)}.</p>
<p>If your requirement is urgent, you can reach us on WhatsApp or by phone at ${esc(site.contact.phoneDisplay)}.</p>
<p>Regards,<br/>${esc(site.name)}<br/>${esc(site.tagline)}</p>
<p style="font-size:12px;color:#5b6b80">Any fee indicated on our website is indicative. The final monthly fee is confirmed after we review your transaction volume and scope.</p>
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

