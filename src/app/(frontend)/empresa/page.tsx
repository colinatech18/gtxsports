import { getPayload } from "payload";
import configPromise from "@/payload.config";
import type { Metadata } from "next";
import EmpresaContent from "./EmpresaContent";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Empresa — GTX Sports",
  description:
    "Conheça a história, valores e estrutura da GTX Sports, fabricante de uniformes esportivos personalizados há mais de 15 anos.",
};

export default async function EmpresaPage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "empresa-page" })) as Record<string, unknown>;
  } catch {
    // DB may not be seeded yet — render with defaults
  }

  return <EmpresaContent data={data as never} />;
}
