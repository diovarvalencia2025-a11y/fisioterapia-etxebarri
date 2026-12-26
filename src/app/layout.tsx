import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/sites/fisioterapia-etxebarri/SiteFooter";
import { SiteHeader } from "@/components/sites/fisioterapia-etxebarri/SiteHeader";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://diovarvalencia2025-a11y.github.io"),
  title: {
    default: "Fisioterapia y Rehabilitación en Etxebarri",
    template: "%s | Fisioterapia Etxebarri",
  },
  description:
    "Clínica desde 2007 en Antonio Epalza 9, Etxebarri. Deportiva, masaje y ondas de choque. 944 494 029.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Fisioterapia y Rehabilitación Etxebarri",
    url: "https://diovarvalencia2025-a11y.github.io/fisioterapia-etxebarri/",
    title: "Fisioterapia y Rehabilitación en Etxebarri",
    description:
      "Clínica desde 2007 en Antonio Epalza 9, Etxebarri. Deportiva, masaje y ondas de choque. 944 494 029.",
    images: [
      {
        url: "https://diovarvalencia2025-a11y.github.io/fisioterapia-etxebarri/og-image.jpg",
        secureUrl:
          "https://diovarvalencia2025-a11y.github.io/fisioterapia-etxebarri/og-image.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Fisioterapia y Rehabilitación Etxebarri desde 2007",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fisioterapia y Rehabilitación en Etxebarri",
    description:
      "Clínica desde 2007 en Antonio Epalza 9, Etxebarri. Deportiva, masaje y ondas de choque. 944 494 029.",
    images: [
      "https://diovarvalencia2025-a11y.github.io/fisioterapia-etxebarri/og-image.jpg",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-[#161d18] overflow-x-hidden selection:bg-[#6ea815]/20 selection:text-[#161d18]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
