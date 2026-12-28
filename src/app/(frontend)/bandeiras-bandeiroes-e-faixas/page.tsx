import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { getSeoMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import BandeirasContent from "./BandeirasContent";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const path = "/bandeiras-bandeiroes-e-faixas";
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "bandeiras-page" });
    return getSeoMetadata(
      (data as Record<string, unknown>).meta as Parameters<typeof getSeoMetadata>[0],
      { path },
    );
  } catch {
    return getSeoMetadata(null, { path });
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
