"use client";

import Link from "next/link";

type Common = { id: string; label: string; error?: string; hint?: string; required?: boolean };

const describedBy = (id: string, error?: string, hint?: string) =>
  [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;

function Messages({ id, error, hint }: { id: string; error?: string; hint?: string }) {
  return (
    <>
      {hint && !error && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}

const Req = ({ required }: { required?: boolean }) =>
  required ? (
    <span className="text-brand-600" aria-hidden="true">
      {" "}
      *
    </span>
  ) : (
    <span className="font-normal text-muted"> (optional)</span>
  );

export function TextField({
  id,
  label,
  error,
  hint,
  required,
  ...props
}: Common & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        <Req required={required} />
      </label>
      <input
        id={id}
        name={id}
        required={required}
        aria-required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className="field-input"
        {...props}
      />
      <Messages id={id} error={error} hint={hint} />
    </div>
  );
}

export function TextArea({
  id,
  label,
  error,
  hint,
  required,
  ...props
}: Common & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        <Req required={required} />
      </label>
      <textarea
        id={id}
        name={id}
        required={required}
        aria-required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className="field-input min-h-[7.5rem] resize-y"
        {...props}
      />
      <Messages id={id} error={error} hint={hint} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  error,
  hint,
  required,
  options,
  placeholder = "Select an option",
  ...props
}: Common & { options: readonly { value: string; label: string }[]; placeholder?: string } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        <Req required={required} />
      </label>
      <select
        id={id}
        name={id}
        required={required}
        aria-required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className="field-input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23102c54%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_0.8rem_center] bg-no-repeat pr-10"
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Messages id={id} error={error} hint={hint} />
    </div>
  );
}

export function YesNo({
  id,
  label,
  value,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  hint?: string;
}) {
  return (
    <fieldset>
      <legend className="field-label">{label}</legend>
      <div className="grid grid-cols-2 gap-2" role="radiogroup">
        {[
          { v: true, l: "Yes" },
          { v: false, l: "No" },
        ].map((o) => (
          <label
            key={o.l}
            className={`flex cursor-pointer items-center justify-center rounded-[0.625rem] border px-3 py-2.5 text-[0.9375rem] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500 ${
              value === o.v ? "border-brand-500 bg-brand-50 text-brand-700" : "border-[#cfd8e3] bg-white text-body hover:border-[#b3c0cf]"
            }`}
          >
            <input
              type="radio"
              name={id}
              className="sr-only"
              checked={value === o.v}
              onChange={() => onChange(o.v)}
            />
            {o.l}
          </label>
        ))}
      </div>
      {hint && <p className="field-hint">{hint}</p>}
    </fieldset>
  );
}

export function Consent({ checked, onChange, error }: { checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-[0.9375rem]">
        <input
          type="checkbox"
          name="consent"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          required
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "consent-error" : undefined}
          className="mt-1 h-4 w-4 shrink-0 accent-brand-600"
        />
        <span>
          I agree to the{" "}
          <Link href="/terms" className="font-semibold text-brand-600 underline underline-offset-2">
            terms
          </Link>{" "}
          and to Decimerix Finalutions using these details to respond, as set out in the{" "}
          <Link href="/privacy" className="font-semibold text-brand-600 underline underline-offset-2">
            privacy policy
          </Link>
          .
          <span className="text-brand-600" aria-hidden="true">
            {" "}
            *
          </span>
        </span>
      </label>
      {error && (
        <p id="consent-error" className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden honeypot input. Real users never see or fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="company_website">Company website</label>
      <input
        id="company_website"
        name="company_website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function FormAlert({ kind, children }: { kind: "success" | "error"; children: React.ReactNode }) {
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      aria-live="polite"
      className={`rounded-xl border p-4 text-[0.9375rem] ${
        kind === "success" ? "border-brand-400/40 bg-brand-50 text-brand-900" : "border-orange-300 bg-orange-50 text-orange-900"
      }`}
    >
      {children}
    </div>
  );
}
