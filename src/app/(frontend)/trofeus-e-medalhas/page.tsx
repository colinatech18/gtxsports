import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { getSeoMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import { TrofeusMedalhasPage } from "@/components/trofeus/TrofeusMedalhasPage";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const path = "/trofeus-e-medalhas";
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "trofeus-medalhas-page" });
    return getSeoMetadata(
      (data as Record<string, unknown>).meta as Parameters<typeof getSeoMetadata>[0],
      { path },
    );
  } catch {
    return getSeoMetadata(null, { path });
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
