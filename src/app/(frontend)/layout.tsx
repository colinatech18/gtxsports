import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollAnimations } from "@/components/ScrollAnimations";

// Fontes auto-hospedadas (next/font/local) para não depender do Google Fonts
// no build (bug intermitente do Turbopack: vercel/next.js#99114).
// Arquivos = subset latin do Google, mesmos pesos/estilos/display/variáveis CSS.
// Montserrat é fonte variável (um arquivo por estilo cobre os pesos 300–900,
// equivalente a weight ["300".."900"]); Barlow Condensed vem em instâncias 700 e 900.
const montserrat = localFont({
  variable: "--font-montserrat",
  display: "swap",
  src: [
    { path: "./fonts/Montserrat-normal.woff2", weight: "300 900", style: "normal" },
    { path: "./fonts/Montserrat-italic.woff2", weight: "300 900", style: "italic" },
  ],
});

const barlowCondensed = localFont({
  variable: "--font-barlow-condensed",
  display: "swap",
  src: [
    { path: "./fonts/BarlowCondensed-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/BarlowCondensed-900-normal.woff2", weight: "900", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Camisetas e Uniformes Personalizados no Mato Grosso | GTX",
  description:
    "Empresa de camisetas e uniformes personalizados no Mato Grosso, em Cuiabá. Somos a Nº1 em tecido com proteção UV 50+ e impressão digital, orçamento rápido no WhatsApp.",
  icons: { icon: "/favicon.png", shortcut: "/favicon.png", apple: "/favicon.png" },
  metadataBase: new URL("https://gtxsports.com.br"),
  openGraph: {
    title: "Camisetas e Uniformes Personalizados no Mato Grosso | GTX",
    description:
      "Empresa de camisetas e uniformes personalizados no Mato Grosso, em Cuiabá. Somos a Nº1 em tecido com proteção UV 50+ e impressão digital, orçamento rápido no WhatsApp.",
    url: "https://gtxsports.com.br",
    siteName: "GTX Sports",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Camisetas e Uniformes Personalizados no Mato Grosso | GTX",
    description:
      "Empresa de camisetas e uniformes personalizados no Mato Grosso, em Cuiabá. Somos a Nº1 em tecido com proteção UV 50+ e impressão digital, orçamento rápido no WhatsApp.",
  },
  verification: {
    google: "3YwVlag9PS-SSebEMKgnesCWXtfwzvZzsOjRF9AbpgY",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://gtxsports.com.br/#organization",
      name: "GTX Sports",
      url: "https://gtxsports.com.br",
      description:
        "Fabricante de uniformes esportivos personalizados há mais de 15 anos.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cuiabá",
        addressRegion: "MT",
        addressCountry: "BR",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://gtxsports.com.br/#website",
      url: "https://gtxsports.com.br",
      name: "GTX Sports",
      inLanguage: "pt-BR",
      publisher: { "@id": "https://gtxsports.com.br/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://gtxsports.com.br/?s={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-br" className={`${montserrat.variable} ${barlowCondensed.variable}`}>
      <body>
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KJQZZZ8C');`,
          }}
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KJQZZZ8C"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <ScrollAnimations />
        {children}
        <Footer />
      </body>
    </html>
  );
}
