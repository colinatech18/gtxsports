import { getPayload } from "payload";
import configPromise from "@/payload.config";
import type { Metadata } from "next";
import BandeirasContent from "./BandeirasContent";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Bandeiras, Bandeirões e Faixas Personalizadas — GTX Sports",
  description:
    "Bandeiras, bandeirões e faixas personalizadas sob medida, com cores vibrantes e acabamento resistente para torcidas, empresas, eventos, lojas e campanhas em todo o Brasil.",
};

export default async function BandeirasFaixasPage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "bandeiras-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return <BandeirasContent data={data} />;
}
