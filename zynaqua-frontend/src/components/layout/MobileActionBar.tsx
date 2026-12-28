"use client";

import { ButtonLink } from "@/components/ui";
import { usePathname } from "next/navigation";
import { DemoButton } from "@/components/home/DemoButton";
import { CalendarPlus, Phone } from "lucide-react";
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  displayPhoneNumber,
  navbarWhatsAppMessage,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function MobileActionBar() {
  const pathname = usePathname();
  if (/^\/products\/[^/]+$/.test(pathname)) return null;

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal-100 bg-white/95 px-3 pt-2 shadow-elevated backdrop-blur-sm md:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-3 items-center gap-2">
        <ButtonLink
          href={buildPhoneUrl()}
          variant="outline"
          size="sm"
          aria-label={`Call ZynAqua at ${displayPhoneNumber()}`}
          className="h-12 min-h-12 w-full min-w-0 gap-1 whitespace-nowrap px-1 text-[11px] leading-none"
        >
          <Phone size={16} aria-hidden="true" className="shrink-0" />
          Call
        </ButtonLink>
        <ButtonLink
          href={buildWhatsAppUrl(navbarWhatsAppMessage())}
          variant="whatsapp"
          size="sm"
          aria-label="Chat with ZynAqua on WhatsApp"
          className="h-12 min-h-12 w-full min-w-0 gap-1 whitespace-nowrap px-1 text-[11px] leading-none"
        >
          <WhatsAppIcon size={16} />
          WhatsApp
        </ButtonLink>
        <DemoButton
          variant="primary"
          size="sm"
          className="h-12 min-h-12 w-full min-w-0 gap-1 whitespace-nowrap px-1 text-[11px] leading-none"
        >
          <CalendarPlus size={16} aria-hidden="true" className="shrink-0" />
          Book Demo
        </DemoButton>
      </div>
    </nav>
  );
}
