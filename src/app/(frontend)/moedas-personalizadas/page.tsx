import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { getSeoMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import MoedasContent from "./MoedasContent";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const path = "/moedas-personalizadas";
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "moedas-page" });
    return getSeoMetadata(
      (data as Record<string, unknown>).meta as Parameters<typeof getSeoMetadata>[0],
      { path },
    );
  } catch {
    return getSeoMetadata(null, { path });
  }
}

export default async function MoedasPage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "moedas-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return (
    <>
      <WebPageJsonLd path="/moedas-personalizadas/" name="Moedas Personalizadas: Militares e Corporativas" />
      <MoedasContent data={data} />
    </>
  );
}
