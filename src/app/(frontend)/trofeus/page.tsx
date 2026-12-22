import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { buildMetadata } from "@/lib/seo";
import { TrofeusMedalhasPage } from "@/components/trofeus/TrofeusMedalhasPage";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "trofeus-medalhas-page" });
    return buildMetadata({
      fallbackTitle: "Troféus e Medalhas Personalizados — GTX Sports",
      fallbackDescription: "Medalhas e troféus personalizados, produzidos com tecnologia de ponta para garantir um acabamento impecável e durabilidade superior. Transforme conquistas em lembranças eternas!",
      path: "/trofeus",
      seo: (data as Record<string, unknown>).seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle: "Troféus e Medalhas Personalizados — GTX Sports",
      fallbackDescription: "Medalhas e troféus personalizados, produzidos com tecnologia de ponta para garantir um acabamento impecável e durabilidade superior. Transforme conquistas em lembranças eternas!",
      path: "/trofeus",
    });
  }
}

export default async function TrofeusPage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "trofeus-medalhas-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return <TrofeusMedalhasPage data={data} />;
}
