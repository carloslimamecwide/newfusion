export function getWhatsAppUrl(message?: string): string | null {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim().replace(/[\s()-]/g, "").replace(/^\+/, "");
  // Older .env.example files contained an illustrative Portuguese number.
  if (!phone || phone === "351912345678" || !/^[1-9]\d{6,14}$/.test(phone)) return null;
  const base = `https://wa.me/${phone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
