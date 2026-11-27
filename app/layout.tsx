import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";
import { config } from "@/config";
import { t } from "@/data/texts";
import { CartProvider } from "@/components/cart/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCartBar } from "@/components/MobileCartBar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  metadataBase: new URL(config.SITE_URL),
  title: { default: t.meta.title, template: t.meta.titleTemplate },
  description: t.meta.description,
  applicationName: config.BRAND_NAME,
  keywords: [
    "AIO Coffee",
    "toptan cookie",
    "toptan tatlı",
    "toptan sandviç",
    "toptan kahve",
    "kafe tedarik",
    "İstanbul toptan",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: `${config.BRAND_NAME} Toptan`,
    title: t.meta.title,
    description: t.meta.description,
    url: "/",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "AIO Coffee — Kafeniz için toptan lezzet",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.title,
    description: t.meta.description,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#5e142b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <CartProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <MobileCartBar />
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  );
}
