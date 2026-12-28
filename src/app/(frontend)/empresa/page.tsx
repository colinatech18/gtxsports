import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { buildMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import EmpresaContent from "./EmpresaContent";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "empresa-page" });
    return buildMetadata({
      fallbackTitle: "Fabricante de Uniformes Esportivos desde 2011 | GTX Sports",
      fallbackDescription: "Mais de 15 anos fabricando uniformes esportivos com qualidade e tecnologia. Conheça a GTX Sports: história, valores e por que somos referência no Centro-Oeste.",
      path: "/empresa",
      ogType: "article",
      seo: (data as Record<string, unknown>).seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle: "Fabricante de Uniformes Esportivos desde 2011 | GTX Sports",
      fallbackDescription: "Mais de 15 anos fabricando uniformes esportivos com qualidade e tecnologia. Conheça a GTX Sports: história, valores e por que somos referência no Centro-Oeste.",
      path: "/empresa",
      ogType: "article",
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

  return (
    <>
      <WebPageJsonLd path="/empresa/" name="Fabricante de Uniformes Esportivos desde 2011 | GTX Sports" />
      <EmpresaContent data={data as never} />
    </>
  );
}
