import Link from "next/link";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap";
const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-[0_6px_18px_-8px_rgb(38_120_86/0.7)] hover:bg-brand-700 hover:-translate-y-0.5 active:translate-y-0",
  secondary: "border border-navy-800/15 bg-white text-navy-800 hover:border-navy-800/35 hover:-translate-y-0.5",
  ghost: "text-navy-800 hover:text-brand-600",
  light: "bg-white text-navy-900 hover:bg-brand-50 hover:-translate-y-0.5",
};
const sizes: Record<Size, string> = { md: "px-5 py-2.5 text-[0.9375rem]", lg: "px-6 py-3.5 text-base" };

export const buttonClass = (variant: Variant = "primary", size: Size = "md", extra = "") =>
  `${base} ${variants[variant]} ${sizes[size]} ${extra}`;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow,
  className = "",
  external,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const content = (
    <>
      {children}
      {arrow && <Icon name="arrow" className="h-4 w-4" />}
    </>
  );
  const cls = buttonClass(variant, size, className);
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "max-w-2xl md:mx-auto md:text-center" : "max-w-2xl"} data-reveal>
      {eyebrow && <p className={`eyebrow ${align === "center" ? "md:justify-center" : ""}`}>{eyebrow}</p>}
      <Tag className={`mt-3 font-bold ${Tag === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-[2.5rem]"} leading-[1.12]`}>
        {title}
      </Tag>
      {intro && <p className="mt-4 text-lg leading-relaxed text-body">{intro}</p>}
    </div>
  );
}

export function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
        <Icon name="check" className="h-3.5 w-3.5" />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      <div className="container-page relative py-16 sm:py-20">
        <div className="max-w-3xl animate-fade-up">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-bold leading-[1.1] sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-body sm:text-xl">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
