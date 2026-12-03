import { getPayload } from "payload";
import configPromise from "@/payload.config";
import type { Metadata } from "next";
import ComunicacaoVisualContent from "./ComunicacaoVisualContent";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Comunicação Visual em Tecido — GTX Sports",
  description:
    "Backdrops, banners, faixas e painéis em tecido com impressão digital de alta resolução. Mais leve, mais bonito e mais prático que a lona.",
};

export default async function ComunicacaoVisualPage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "comunicacao-visual-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return <ComunicacaoVisualContent data={data} />;
}
