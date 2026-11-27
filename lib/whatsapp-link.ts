import { config } from "@/config";

/** wa.me sohbet bağlantısı (mesajsız) */
export function whatsappChatUrl(text?: string) {
  const base = `https://wa.me/${config.WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Numara hâlâ varsayılan placeholder mı? */
export const isWhatsappPlaceholder = config.WHATSAPP_NUMBER === "905000000000";

/** 905321234567 → +90 532 123 45 67 */
export function formatPhoneDisplay(num: string) {
  const m = num.match(/^90(\d{3})(\d{3})(\d{2})(\d{2})$/);
  return m ? `+90 ${m[1]} ${m[2]} ${m[3]} ${m[4]}` : `+${num}`;
}
