import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { TrofeuV2Content } from "./TrofeuV2Content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Troféus Personalizados — GTX Sports",
  description:
    "Troféus personalizados com design exclusivo, corte a laser e impressão UV. Do campeonato à homenagem, dê à premiação a identidade do seu evento.",
};

export default async function TrofeuPage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "trofeus-v2-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return <TrofeuV2Content data={data} />;
}
