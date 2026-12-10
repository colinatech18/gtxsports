import { getPayload } from "payload";
import configPromise from "@/payload.config";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeSegmentos } from "@/components/home/HomeSegmentos";
import { HomeHIW } from "@/components/home/HomeHIW";
import { HomeBeneficios } from "@/components/home/HomeBeneficios";
import { HomeStats } from "@/components/home/HomeStats";
import { HomeDepoimentos } from "@/components/home/HomeDepoimentos";
import { HomeMedalhas } from "@/components/home/HomeMedalhas";
import { HomeComunicacaoVisual } from "@/components/home/HomeComunicacaoVisual";
import { HomePortfolio } from "@/components/home/HomePortfolio";
import { HomeSimulador } from "@/components/home/HomeSimulador";
import { HomeFinalCTA } from "@/components/home/HomeFinalCTA";
import { HomeFAQ } from "@/components/home/HomeFAQ";

export const revalidate = 60;

export default async function HomePage() {
  let data: Record<string, unknown> = {};
  try {
    const payload = await getPayload({ config: configPromise });
    data = (await payload.findGlobal({ slug: "home-page" })) as Record<string, unknown>;
  } catch {
    // DB may not be seeded yet — render with defaults
  }

  return (
    <main className="page-home">
      <HomeHero data={data} />
      <HomeSegmentos data={data} />
      <HomeHIW data={data} />
      <HomeBeneficios data={data} />
      <HomeStats data={data} />
      <HomeDepoimentos data={data} />
      <HomeMedalhas data={data} />
      <HomeComunicacaoVisual data={data} />
      <HomePortfolio data={data} />
      <HomeSimulador data={data} />
      <HomeFinalCTA data={data} />
      <HomeFAQ data={data} />
    </main>
  );
}
