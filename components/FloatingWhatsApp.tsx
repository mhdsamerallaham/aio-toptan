"use client";

import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { WhatsAppIcon } from "@/components/icons";
import { useHydrated } from "@/lib/persistent-store";
import { whatsappChatUrl } from "@/lib/whatsapp-link";

const DEFAULT_MESSAGE = "Merhaba, AIO Coffee toptan satış hakkında bilgi almak istiyorum.";

/** Sağ alt köşede sabit WhatsApp iletişim butonu */
export function FloatingWhatsApp() {
  const { lines } = useCart();
  const hydrated = useHydrated();
  const pathname = usePathname();

  const hasMobileCartBar = hydrated && lines.length > 0 && pathname !== "/sepet";

  return (
    <a
      href={whatsappChatUrl(DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geç"
      title="WhatsApp ile iletişime geç"
      className={`fixed right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:scale-105 hover:bg-[#1ebe5d] active:scale-95 sm:right-6 ${
        hasMobileCartBar ? "bottom-24 md:bottom-6" : "bottom-5 sm:bottom-6"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
