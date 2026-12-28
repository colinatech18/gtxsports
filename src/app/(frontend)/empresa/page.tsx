import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { getSeoMetadata } from "@/lib/seo";
import { WebPageJsonLd } from "@/components/WebPageJsonLd";
import EmpresaContent from "./EmpresaContent";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const path = "/empresa";
  try {
    const payload = await getPayload({ config: configPromise });
    const data = await payload.findGlobal({ slug: "empresa-page" });
    return getSeoMetadata(
      (data as Record<string, unknown>).meta as Parameters<typeof getSeoMetadata>[0],
      { path },
    );
  } catch {
    return getSeoMetadata(null, { path });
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
