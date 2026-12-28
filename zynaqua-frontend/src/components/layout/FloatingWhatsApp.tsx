"use client";

import { buildWhatsAppUrl, floatingWhatsAppMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(floatingWhatsAppMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ZynAqua on WhatsApp"
      className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-whatsapp shadow-elevated transition-transform duration-200 hover:scale-105 md:flex"
    >
      <WhatsAppIcon />
    </a>
  );
}