import { getPayload } from "payload";
import configPromise from "@/payload.config";
import type { Metadata } from "next";
import MoedasContent from "./MoedasContent";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Moedas Personalizadas — GTX Sports",
  description:
    "Moedas personalizadas em metal com impressão digital UV e corte a laser. Design exclusivo frente e verso para eventos, empresas e colecionadores.",
};

export default async function MoedasPage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "moedas-page" })) as Record<string, unknown>;
  } catch { /* use defaults */ }

  return <MoedasContent data={data} />;
}
