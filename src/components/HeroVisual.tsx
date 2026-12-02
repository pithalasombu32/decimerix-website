import { Icon } from "./Icon";

/**
 * Hero illustration: a stylised monthly close dashboard built from brand colours.
 * Pure SVG and HTML, so it loads instantly and stays sharp on every screen.
 * Contains no figures: status labels and an unlabelled chart only.
 */
export function HeroVisual() {
  const bars = [38, 52, 46, 61, 58, 72, 68, 84];
  return (
    <div className="relative mx-auto w-full max-w-[34rem]" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand-100 via-teal-100/60 to-transparent blur-2xl" />

      {/* Main card */}
      <div className="relative rounded-2xl border border-line bg-white p-5 shadow-lift sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Monthly close</p>
            <p className="mt-1 font-display text-lg font-bold text-navy-800">Management report</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" /> Books closed
          </span>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 min-[400px]:gap-3">
          {[
            { k: "Bank", v: "Reconciled" },
            { k: "GST returns", v: "Filed" },
            { k: "Books", v: "Closed" },
          ].map((m) => (
            <div key={m.k} className="@container min-w-0 rounded-xl border border-line bg-surface px-2 py-3 min-[400px]:px-2.5 sm:px-3">
              <p className="text-[0.7rem] font-medium text-muted">{m.k}</p>
              <p className="mt-1 truncate font-display text-[clamp(0.6rem,15.5cqi,1.125rem)] font-bold text-navy-800">{m.v}</p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex items-end gap-2 sm:gap-3" style={{ height: 120 }}>
            {bars.map((h, i) => (
              <div key={i} className="flex h-full flex-1 flex-col justify-end">
                <div
                  className={`rounded-t-md ${i === bars.length - 1 ? "bg-brand-500" : i % 2 ? "bg-teal-500/70" : "bg-navy-800/80"}`}
                  style={{ height: `${h}%`, animation: `fade-up .8s ${0.1 + i * 0.06}s cubic-bezier(.2,.7,.2,1) both` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[0.65rem] font-medium text-muted">
            <span>Apr</span>
            <span>Nov</span>
          </div>
        </div>
      </div>

      {/* Floating reconciliation card */}
      <div className="absolute -left-4 bottom-10 hidden w-56 rounded-xl border border-line bg-white p-4 shadow-lift sm:-left-10 sm:block">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
            <Icon name="gst" className="h-4 w-4" />
          </span>
          <p className="text-sm font-semibold text-navy-800">GSTR-2B vs books</p>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full w-full rounded-full bg-brand-400" />
        </div>
        <p className="mt-2 text-xs text-muted">Input tax credit reconciled</p>
      </div>

      {/* Floating bank card */}
      <div className="absolute -right-3 -top-6 hidden rounded-xl border border-line bg-white px-4 py-3 shadow-lift sm:-right-8 sm:block">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-800 text-white">
            <Icon name="check" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-navy-800">Bank reconciliation</p>
            <p className="text-xs text-muted">All accounts matched</p>
          </div>
        </div>
      </div>
    </div>
  );
}
