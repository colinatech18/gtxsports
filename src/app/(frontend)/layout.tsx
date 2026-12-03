import type { Metadata } from "next";
import { Montserrat, Barlow_Condensed } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollAnimations } from "@/components/ScrollAnimations";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["700", "900"],
});

export const metadata: Metadata = {
  title: "GTX Sports — Uniformes Esportivos Personalizados",
  description:
    "Fabricante de uniformes esportivos personalizados há mais de 15 anos. Tecido UV 50+, impressão digital, pedido mínimo de 20 peças.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-br" className={`${montserrat.variable} ${barlowCondensed.variable}`}>
      <body>
        <Header />
        <ScrollAnimations />
        {children}
        <Footer />
      </body>
    </html>
  );
}
