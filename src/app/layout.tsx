import type { Metadata } from "next";
import { Urbanist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import SplashWrapper from "@/components/store/SplashWrapper";
import ChatWidget from "@/components/store/ChatWidget";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atlascore.pt"),
  title: "Atlas Core — Automação Digital & Workflows N8N",
  description:
    "Workflows N8N prontos a deploy para automação empresarial. Clínicas, e-commerce, imobiliárias, RH e mais. Soluções digitais profissionais em Portugal.",
  keywords: [
    "Atlas Core",
    "N8N",
    "automação",
    "workflows digitais",
    "workflows N8N prontos",
    "automação empresarial",
    "soluções digitais",
    "automação para clínicas",
    "automação e-commerce",
    "compra segura",
    "loja digital Portugal",
    "Sergio Monteiro",
    "NIF 219458090",
  ],
  authors: [{ name: "Sergio Monteiro" }],
  creator: "Atlas Core",
  publisher: "Sergio Monteiro",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://atlascore.pt",
    siteName: "Atlas Core",
    title: "Atlas Core — Automação Digital & Workflows N8N",
    description:
      "Workflows N8N prontos a deploy. Automação inteligente para o teu negócio.",
    category: "Software",
    images: [
      {
        url: "/images/hero/hero-bg.png",
        width: 1152,
        height: 864,
        alt: "Atlas Core — Automação Digital & Workflows N8N",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Core — Automação Digital & Workflows N8N",
    description:
      "Workflows N8N prontos a deploy em Portugal. Automação inteligente para o teu negócio.",
    images: ["/images/hero/hero-bg.png"],
  },
  alternates: {
    canonical: "https://atlascore.pt",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Atlas Core — Workflows N8N",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Coleção de workflows N8N prontos para automação empresarial, e-commerce e gestão de clínicas. Soluções digitais profissionais.",
      url: "https://atlascore.pt",
      offers: {
        "@type": "Offer",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
      },
      publisher: {
        "@type": "Person",
        name: "Sergio Monteiro",
        identifier: "PT219458090",
        taxID: "219458090",
      },
    },
    {
      "@type": "Organization",
      name: "Atlas Core",
      url: "https://atlascore.pt",
      logo: "https://atlascore.pt/logo.svg",
      contactPoint: {
        "@type": "ContactPoint",
        email: "geral@atlascore.pt",
        contactType: "customer service",
        availableLanguage: ["Portuguese", "English"],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${urbanist.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#050505] text-white overflow-x-hidden`}
      >
        <SplashWrapper>
          {children}
        </SplashWrapper>
        <ChatWidget />
        <Toaster />
      </body>
    </html>
  );
}
