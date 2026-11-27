import Image from "next/image";
import Link from "next/link";
import { config } from "@/config";
import { t } from "@/data/texts";
import { WhatsAppIcon } from "@/components/icons";
import { formatPhoneDisplay, whatsappChatUrl } from "@/lib/whatsapp-link";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto bg-bordo-dark text-krem">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Image src="/logo-light.png" alt="AIO All in One logosu" width={399} height={240} className="h-14 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-krem/85">{t.footer.tagline}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-krem/70">{t.footer.contact}</h2>
          <a
            href={whatsappChatUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-krem px-5 text-sm font-semibold text-bordo transition hover:bg-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t.footer.whatsapp}
          </a>
          <p className="mt-3 text-sm text-krem/85">{formatPhoneDisplay(config.WHATSAPP_NUMBER)}</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li>
              <Link href="/urunler" className="text-krem/85 underline-offset-4 hover:text-white hover:underline">
                {t.nav.products}
              </Link>
            </li>
            <li>
              <Link href="/sepet" className="text-krem/85 underline-offset-4 hover:text-white hover:underline">
                {t.nav.cart}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-krem/70">{t.footer.termsTitle}</h2>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-krem/85">
            {t.footer.terms.map((line) => (
              <li key={line} className="flex gap-2">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-kirmizi" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-krem/10">
        <p className="container-page py-5 text-xs text-krem/70">{t.footer.rights(year)}</p>
      </div>
    </footer>
  );
}
