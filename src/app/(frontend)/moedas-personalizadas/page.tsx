import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { buildMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import MoedasContent from "./MoedasContent";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "moedas-page" });
    return buildMetadata({
      fallbackTitle: "Moedas Personalizadas: Militares e Corporativas",
      fallbackDescription: "Conheça as moedas personalizadas da GTX, referência em todo Brasil. Criamos moedas militares de todas as forças armadas e também moedas de conquistas.",
      path: "/moedas-personalizadas",
      ogType: "article",
      seo: (data as Record<string, unknown>).seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle: "Moedas Personalizadas: Militares e Corporativas",
      fallbackDescription: "Conheça as moedas personalizadas da GTX, referência em todo Brasil. Criamos moedas militares de todas as forças armadas e também moedas de conquistas.",
      path: "/moedas-personalizadas",
      ogType: "article",
    });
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
