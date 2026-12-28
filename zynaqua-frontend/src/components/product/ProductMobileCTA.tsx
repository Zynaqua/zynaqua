import { ButtonLink } from "@/components/ui";
import { Phone } from "lucide-react";
import { buildPhoneUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";

interface ProductMobileCTAProps {
  price: number;
  href: string;
}

export function ProductMobileCTA({ price, href }: ProductMobileCTAProps) {
  return (
    <div
      className="product-mobile-cta fixed inset-x-0 bottom-0 z-30 border-t border-charcoal-100 bg-white/95 px-4 pt-2 shadow-elevated backdrop-blur-sm md:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-md items-center gap-3">
        <span className="flex-1 whitespace-nowrap text-base font-bold text-charcoal-950">
          ₹{price.toLocaleString("en-IN")}
        </span>
        <ButtonLink
          href={buildPhoneUrl()}
          variant="outline"
          size="icon"
          aria-label="Call ZynAqua"
        >
          <Phone size={20} aria-hidden="true" />
        </ButtonLink>
        <ButtonLink
          href={href}
          variant="whatsapp"
          size="sm"
          aria-label="Enquire on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={16} />
          WhatsApp
        </ButtonLink>
      </div>
    </div>
  );
}
