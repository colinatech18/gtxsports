import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { buildMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import BandeirasContent from "./BandeirasContent";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "bandeiras-page" });
    return buildMetadata({
      fallbackTitle: "Bandeiras, Bandeirões e Faixas - GTX Sports",
      fallbackDescription: "Bandeiras, bandeirões e faixas personalizadas sob medida, com cores vibrantes e acabamento resistente para torcidas, empresas, eventos, lojas e campanhas em todo o Brasil.",
      path: "/bandeiras-bandeiroes-e-faixas",
      ogType: "article",
      omitDescription: true,
      seo: (data as Record<string, unknown>).seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle: "Bandeiras, Bandeirões e Faixas - GTX Sports",
      fallbackDescription: "Bandeiras, bandeirões e faixas personalizadas sob medida, com cores vibrantes e acabamento resistente para torcidas, empresas, eventos, lojas e campanhas em todo o Brasil.",
      path: "/bandeiras-bandeiroes-e-faixas",
      ogType: "article",
      omitDescription: true,
    });
  }
}

export default async function BandeirasFaixasPage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "bandeiras-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return (
    <>
      <WebPageJsonLd path="/bandeiras-bandeiroes-e-faixas/" name="Bandeiras, Bandeirões e Faixas - GTX Sports" />
      <BandeirasContent data={data} />
    </>
  );
}
