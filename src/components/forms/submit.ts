"use client";

export type SubmitResult = { ok: boolean; message: string; errors?: Record<string, string> };

export async function submitEnquiry(payload: unknown): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => null)) as SubmitResult | null;
    if (!data) return { ok: false, message: "Unexpected response from the server. Please try again." };
    return data;
  } catch {
    return {
      ok: false,
      message: "We could not reach the server. Please check your connection and try again.",
    };
  }
}

/** Moves focus to the first invalid field after a failed submission. */
export function focusFirstError(errors: Record<string, string>) {
  const first = Object.keys(errors)[0];
  if (!first) return;
  requestAnimationFrame(() => {
    const el = document.getElementById(first) || document.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.focus();
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}
