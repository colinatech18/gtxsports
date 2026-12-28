import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { buildMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import { TrofeuV2Content } from "./TrofeuV2Content";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "trofeus-v2-page" });
    return buildMetadata({
      fallbackTitle: "Troféus Personalizados para Eventos | GTX Sports",
      fallbackDescription: "Troféus personalizados para campeonatos, empresas e eventos. Design exclusivo, corte a laser e impressão UV. Solicite seu orçamento na GTX Sports.",
      path: "/trofeu",
      ogType: "article",
      seo: (data as Record<string, unknown>).seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle: "Troféus Personalizados para Eventos | GTX Sports",
      fallbackDescription: "Troféus personalizados para campeonatos, empresas e eventos. Design exclusivo, corte a laser e impressão UV. Solicite seu orçamento na GTX Sports.",
      path: "/trofeu",
      ogType: "article",
    });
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
