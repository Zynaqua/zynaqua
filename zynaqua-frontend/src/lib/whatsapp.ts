const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

if (!WHATSAPP_NUMBER && typeof window !== "undefined") {
  // Fail loud in the browser console during dev rather than silently
  // producing a broken wa.me link with no number.
  console.error(
    "NEXT_PUBLIC_WHATSAPP_NUMBER is not set. WhatsApp links will not work."
  );
}

function businessWhatsAppNumber(): string {
  const digits = (WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  const nationalNumber = digits.replace(/^(?:91)+/, "");

  if (nationalNumber.length !== 10) {
    throw new Error(
      "NEXT_PUBLIC_WHATSAPP_NUMBER must contain a 10-digit Indian number, optionally prefixed with 91."
    );
  }

  return `91${nationalNumber}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const number = businessWhatsAppNumber();
  const url = `https://wa.me/${number}`;
  return message === undefined ? url : `${url}?text=${encodeURIComponent(message)}`;
}

export function buildPhoneUrl(mobile?: string): string {
  const digits = (mobile ?? WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  return `tel:+${digits.length === 10 ? `91${digits}` : digits}`;
}

export function buildCustomerWhatsAppUrl(mobile: string, message: string): string {
  const digits = mobile.replace(/\D/g, "");
  const number = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function displayPhoneNumber(): string {
  return "+91 92271 19282";
}

/** Navbar "WhatsApp Us" CTA — generic brand-level enquiry. */
export function navbarWhatsAppMessage(): string {
  return "Hello ZynAqua, I would like to know more about your products.";
}

/** Permanent floating WhatsApp button — present on every page. */
export function floatingWhatsAppMessage(): string {
  return "Hello ZynAqua, I would like to enquire about your water purifiers.";
}

export function productWhatsAppMessage(
  productName: string,
  modelName?: string | null
): string {
  const product = modelName
    ? `${productName} - ${modelName}`
    : productName;

  return `Hello ZynAqua, I am interested in ${product}. Please share more details.`;
}

/** AMC page WhatsApp CTA. */
export function amcWhatsAppMessage(): string {
  return "Hello ZynAqua, I would like to know more about your AMC plans.";
}

export function demoFormWhatsAppMessage(details: {
  name: string;
  mobile: string;
  email?: string;
  city: string;
  pincode: string;
  address: string;
}): string {
  const lines = [
    "Hello ZynAqua, I just submitted a Free Demo request:",
    `Name: ${details.name}`,
    `Mobile: ${details.mobile}`,
    details.email ? `Email: ${details.email}` : null,
    `City: ${details.city}`,
    `Pincode: ${details.pincode}`,
    `Address: ${details.address}`,
  ].filter(Boolean);
  return lines.join("\n");
}