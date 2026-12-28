import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { getSeoMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import { TrofeuV2Content } from "./TrofeuV2Content";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const path = "/trofeu";
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "trofeus-v2-page" });
    return getSeoMetadata(
      (data as Record<string, unknown>).meta as Parameters<typeof getSeoMetadata>[0],
      { path },
    );
  } catch {
    return getSeoMetadata(null, { path });
  }
}

export default async function TrofeuPage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "trofeus-v2-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return (
    <>
      <WebPageJsonLd path="/trofeu/" name="Troféus Personalizados para Eventos | GTX Sports" />
      <TrofeuV2Content data={data} />
    </>
  );
}
