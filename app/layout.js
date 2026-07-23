import "./globals.css";

import { Geist } from "next/font/google";

import BackgroundGrid from "@/components/common/BackgroundGrid";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://verdacore.com"),

  title: {
    default: "VerdaCore | Smart Recycling Platform",
    template: "%s | VerdaCore",
  },

  description:
    "Plataforma inteligente para monitorear, optimizar y medir el impacto del reciclaje PET mediante IoT, analítica en tiempo real y economía circular.",

  keywords: [
    "VerdaCore",
    "reciclaje inteligente",
    "reciclaje PET",
    "economía circular",
    "IoT",
    "analítica ambiental",
    "tecnología ambiental",
    "sostenibilidad",
  ],

  authors: [
    {
      name: "VerdaCore",
    },
  ],

  creator: "VerdaCore",
  publisher: "VerdaCore",

  icons: {
    icon: "/logo/favicon.ico",
    shortcut: "/logo/favicon.ico",
    apple: "/logo/favicon.ico",
  },

  openGraph: {
    title: "VerdaCore | Smart Recycling Platform",
    description:
      "Transformamos residuos PET en datos e impacto mediante IoT, analítica y economía circular.",
    url: "https://verdacore.com",
    siteName: "VerdaCore",
    locale: "es_PE",
    type: "website",

    images: [
      {
        url: "/logo/logo-horizontal.png",
        width: 1200,
        height: 630,
        alt: "VerdaCore Smart Recycling Platform",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "VerdaCore | Smart Recycling Platform",
    description:
      "Transformamos residuos PET en datos e impacto mediante tecnología inteligente.",
    images: ["/logo/logo-horizontal.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`${geist.className} relative min-h-screen bg-[#07120d] text-white antialiased`}
      >
        <BackgroundGrid />

        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}