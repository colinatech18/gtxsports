import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { TrofeusMedalhasPage } from "@/components/trofeus/TrofeusMedalhasPage";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Medalhas e Troféus Personalizados — GTX Sports",
  description:
    "Medalhas e troféus personalizados, produzidos com tecnologia de ponta para garantir um acabamento impecável e durabilidade superior. Transforme conquistas em lembranças eternas!",
};

export default async function TrofeusMedalhasRoute() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "trofeus-medalhas-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return <TrofeusMedalhasPage data={data} />;
}
