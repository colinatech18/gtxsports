import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comunicação Visual em Tecido — GTX Sports",
  description:
    "Bandeiras, bandeirões, painéis, testeiras, backdrops e estruturas visuais impressas em tecido. Mais leve, vibrante e versátil que a lona. Fábrica têxtil em Mato Grosso com entrega para todo o Brasil.",
};

export default function ComunicacaoVisualTecidoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
