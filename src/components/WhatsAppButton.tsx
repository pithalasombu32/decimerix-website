"use client";

import { whatsappHref } from "@/config/site";
import { track } from "@/lib/analytics";
import { Icon } from "./Icon";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Decimerix on WhatsApp"
      onClick={() => track("click_whatsapp", { location: "floating" })}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1f8f4e] py-3 pl-3 pr-3 text-white shadow-[0_10px_30px_-10px_rgb(16_44_84/0.6)] transition-all hover:-translate-y-0.5 hover:bg-[#1a7d44] sm:pr-5"
    >
      <span className="relative inline-flex">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/30 [animation-duration:2.4s] motion-reduce:hidden" />
        <Icon name="whatsapp" className="relative h-7 w-7" />
      </span>
      <span className="hidden text-sm font-semibold sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
