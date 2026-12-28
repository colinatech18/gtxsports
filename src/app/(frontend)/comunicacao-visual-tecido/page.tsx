import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { buildMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import ComunicacaoVisualContent from "./ComunicacaoVisualContent";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "comunicacao-visual-page" });
    return buildMetadata({
      fallbackTitle: "Comunicação Visual em Tecido — GTX Sports",
      fallbackDescription: "Backdrops, banners, faixas e painéis em tecido com impressão digital de alta resolução. Mais leve, mais bonito e mais prático que a lona.",
      path: "/comunicacao-visual-tecido",
      seo: (data as Record<string, unknown>).seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle: "Comunicação Visual em Tecido — GTX Sports",
      fallbackDescription: "Backdrops, banners, faixas e painéis em tecido com impressão digital de alta resolução. Mais leve, mais bonito e mais prático que a lona.",
      path: "/comunicacao-visual-tecido",
    });
  }
}

export default async function ComunicacaoVisualPage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "comunicacao-visual-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return (
    <>
      <WebPageJsonLd path="/comunicacao-visual-tecido/" name="Comunicação Visual em Tecido — GTX Sports" />
      <ComunicacaoVisualContent data={data} />
    </>
  );
}
