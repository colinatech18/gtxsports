import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { buildMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import { TrofeusMedalhasPage } from "@/components/trofeus/TrofeusMedalhasPage";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "trofeus-medalhas-page" });
    return buildMetadata({
      fallbackTitle: "Troféus e Medalhas - GTX Sports",
      fallbackDescription: "Medalhas e troféus personalizados, produzidos com tecnologia de ponta para garantir um acabamento impecável e durabilidade superior. Transforme conquistas em lembranças eternas!",
      path: "/trofeus-e-medalhas",
      ogType: "article",
      omitDescription: true,
      seo: (data as Record<string, unknown>).seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle: "Troféus e Medalhas - GTX Sports",
      fallbackDescription: "Medalhas e troféus personalizados, produzidos com tecnologia de ponta para garantir um acabamento impecável e durabilidade superior. Transforme conquistas em lembranças eternas!",
      path: "/trofeus-e-medalhas",
      ogType: "article",
      omitDescription: true,
    });
  }
}

export default async function TrofeusMedalhasRoute() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "trofeus-medalhas-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return (
    <>
      <WebPageJsonLd path="/trofeus-e-medalhas/" name="Troféus e Medalhas - GTX Sports" />
      <TrofeusMedalhasPage data={data} />
    </>
  );
}
