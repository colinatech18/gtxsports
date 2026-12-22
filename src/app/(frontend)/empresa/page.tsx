import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { buildMetadata } from "@/lib/seo";
import EmpresaContent from "./EmpresaContent";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "empresa-page" });
    return buildMetadata({
      fallbackTitle: "Empresa — GTX Sports",
      fallbackDescription: "Conheça a história, valores e estrutura da GTX Sports, fabricante de uniformes esportivos personalizados há mais de 15 anos.",
      path: "/empresa",
      seo: (data as Record<string, unknown>).seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle: "Empresa — GTX Sports",
      fallbackDescription: "Conheça a história, valores e estrutura da GTX Sports, fabricante de uniformes esportivos personalizados há mais de 15 anos.",
      path: "/empresa",
    });
  }
}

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
