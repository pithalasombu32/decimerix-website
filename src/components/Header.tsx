"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, site } from "@/config/site";
import { Icon } from "./Icon";
import { buttonClass } from "./ui";
import { track } from "@/lib/analytics";

export function Logo({ className = "h-10 w-auto sm:h-11" }: { className?: string }) {
  return (
    <Image
      src="/brand/decimerix-logo.webp"
      alt={`${site.name} logo`}
      width={491}
      height={132}
      priority
      unoptimized
      className={className}
    />
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow ${
        scrolled ? "border-line shadow-[0_6px_20px_-16px_rgb(16_44_84/0.35)]" : "border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Logo className="h-9 w-auto sm:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors ${
                    isActive(item.href) ? "text-navy-800" : "text-body hover:text-navy-800"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-brand-400" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.contact.phoneHref}
            onClick={() => track("click_call", { location: "header" })}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-navy-800 hover:text-brand-600 xl:inline-flex"
          >
            <Icon name="phone" className="h-4 w-4" />
            {site.contact.phoneDisplay}
          </a>
          <Link href="/pricing#estimator" className={buttonClass("primary", "md", "max-sm:hidden")}>
            Get a Free Quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy-800 lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-[60] overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page py-6">
          <ul className="divide-y divide-line">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center justify-between py-4 text-lg font-semibold ${
                    isActive(item.href) ? "text-brand-600" : "text-navy-800"
                  }`}
                >
                  {item.label}
                  <Icon name="arrow" className="h-4 w-4 opacity-50" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href="/pricing#estimator" className={buttonClass("primary", "lg")}>
              Get a Free Quote
            </Link>
            <a href={site.contact.phoneHref} className={buttonClass("secondary", "lg")}>
              <Icon name="phone" className="h-4 w-4" /> Call {site.contact.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
