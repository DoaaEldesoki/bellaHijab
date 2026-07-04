// Replace with the real business WhatsApp number, digits only, country code first (no +).
export const WHATSAPP_NUMBER = "201000000000"; // TODO: replace with Salsabil's real number

export function buildWhatsAppLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function buildOrderMessage(
  items: { name: string; color: string; size: string; qty: number; price: number }[],
  total: number
) {
  const lines = items.map(
    (i) => `🌸 ${i.name}\n   Size: ${i.size} · Color: ${i.color} · Qty: ${i.qty} — EGP ${i.price * i.qty}`
  );
  return `Hi Hija Bella! I'd like to order:\n\n${lines.join("\n\n")}\n\nTotal: EGP ${total}`;
}

export function buildProductMessage(name: string, color: string, size: string, price: number) {
  return `Hi! I'm interested in:\n\n🌸 ${name}\nSize: ${size} · Color: ${color}\nEGP ${price}\n\nIs it available?`;
}
