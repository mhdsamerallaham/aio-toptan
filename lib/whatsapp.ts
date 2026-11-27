import { config } from "@/config";
import type { CartLine } from "@/components/cart/CartProvider";
import { formatNumber, quantityText } from "@/lib/catalog";
import { whatsappChatUrl } from "@/lib/whatsapp-link";
import { vatShort } from "@/data/texts";

export interface CustomerInfo {
  business: string;
  name: string;
  phone: string;
  address: string;
  note: string;
}

export interface WhatsAppPayload {
  fullMessage: string;
  urlMessage: string;
  url: string;
  truncated: boolean;
}

function formatLine(line: CartLine, index: number): string {
  const qty = quantityText(line.product, line.packs);
  return `${index + 1}) ${line.product.name} - ${line.packs} x ${line.product.packLabel} (${qty}) - ${formatNumber(line.lineTotal)} TL`;
}

function assemble(customer: CustomerInfo, itemLines: string[], total: number): string {
  const header = [
    `Merhaba, ${config.BRAND_NAME} toptan sipariş vermek istiyorum.`,
    `İşletme: ${customer.business.trim() || "-"}`,
    `Yetkili: ${customer.name.trim() || "-"} | Tel: ${customer.phone.trim() || "-"}`,
  ];
  if (customer.address.trim()) {
    header.push(`Adres: ${customer.address.trim()}`);
  }

  const footer = [`TOPLAM: ${formatNumber(total)} TL (${vatShort})`];
  if (customer.note.trim()) {
    footer.push(`Not: ${customer.note.trim()}`);
  }

  return [...header, "", "SİPARİŞ:", ...itemLines, "", ...footer].join("\n");
}

export function buildWhatsAppOrder(
  customer: CustomerInfo,
  lines: CartLine[],
  total: number
): WhatsAppPayload {
  const allRows = lines.map(formatLine);
  const fullMessage = assemble(customer, allRows, total);

  if (encodeURIComponent(fullMessage).length <= config.MAX_ENCODED_MESSAGE_LENGTH) {
    return {
      fullMessage,
      urlMessage: fullMessage,
      url: whatsappChatUrl(fullMessage),
      truncated: false,
    };
  }

  // URL limiti aşılırsa kalemleri sondan kısalt, tam liste panoya kopyalanır
  const kept: string[] = [];
  for (let i = 0; i < allRows.length; i++) {
    const remaining = allRows.length - (i + 1);
    const suffix =
      remaining > 0 ? [`... (+${remaining} ürün daha — tam liste kopyalandı)`] : [];
    const candidate = assemble(customer, [...kept, allRows[i], ...suffix], total);
    if (encodeURIComponent(candidate).length > config.MAX_ENCODED_MESSAGE_LENGTH) {
      break;
    }
    kept.push(allRows[i]);
  }

  const omitted = allRows.length - kept.length;
  const trimmedRows =
    omitted > 0 ? [...kept, `... (+${omitted} ürün daha — tam liste kopyalandı)`] : kept;
  const urlMessage = assemble(customer, trimmedRows, total);

  return {
    fullMessage,
    urlMessage,
    url: whatsappChatUrl(urlMessage),
    truncated: true,
  };
}
