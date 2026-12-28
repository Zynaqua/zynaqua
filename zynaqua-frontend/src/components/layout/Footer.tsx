
import Link from "next/link";
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  displayPhoneNumber,
  navbarWhatsAppMessage,
} from "@/lib/whatsapp";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/amc", label: "AMC" },
];

const SOCIAL_LINKS = [
  {
    href: buildWhatsAppUrl(navbarWhatsAppMessage()),
    label: "WhatsApp",
  },
  {
    href: "https://www.facebook.com/share/1EKBFQ5JLR/",
    label: "Facebook",
  },
  {
    href: "https://www.instagram.com/zynaqua?stkn=dHJyODR3MXZ6a2ds",
    label: "Instagram",
  },
];

export function Footer() {
  return (
    <footer className="border-t border-charcoal-100 bg-charcoal-950 text-charcoal-100 md:pb-20 min-[1312px]:pb-0">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-x-10 gap-y-6 px-4 py-9 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:py-10">

        {/* Brand */}
        <div>
          <span className="text-lg font-extrabold text-white">
            Zyn
            <span className="text-gold-500">
              Aqua
            </span>
          </span>

          <p className="mt-2 max-w-xs text-sm leading-6 text-footer">
            Premium water purifiers built on trust,
            real purification technology, and
            dependable after-sales service.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="mb-2 text-sm font-semibold text-white">
            Quick Links
          </h5>

          <ul className="space-y-1">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-footer hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h5 className="mb-2 text-sm font-semibold text-white">
            Contact
          </h5>

          <ul className="space-y-1 text-sm text-footer">
            <li>
              <a href={buildPhoneUrl()} className="inline-flex min-h-11 items-center hover:text-white">
                {displayPhoneNumber()}
              </a>
            </li>
            <li>
              <a href={buildWhatsAppUrl(navbarWhatsAppMessage())} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white">
                WhatsApp
              </a>
            </li>
            <li>Surat, Gujarat, India</li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h5 className="mb-2 text-sm font-semibold text-white">
            Follow Us
          </h5>

          <ul className="space-y-1">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm text-footer hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal-900 px-6 py-3">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-3 px-4 text-xs text-footer sm:flex-row sm:px-6">

          <p className="text-footer">
            &copy; {new Date().getFullYear()} ZynAqua.
            All rights reserved.
          </p>

          <div className="flex gap-4">
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-11 items-center hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="inline-flex min-h-11 items-center hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}