export const RESTAURANT_PHONE_INTL = "2347063360447";
export const RESTAURANT_PHONE_DISPLAY = "0706 336 0447";

export function whatsappChatUrl(message?: string): string {
  const base = `https://wa.me/${RESTAURANT_PHONE_INTL}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
