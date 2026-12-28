import type { Payload } from "payload";

/**
 * Semeia o SEO (grupo `meta` do @payloadcms/plugin-seo) com os valores da
 * produção (espelham o WordPress/Yoast). É IDEMPOTENTE e NÃO destrutivo:
 * só preenche quando o título ainda está vazio — nunca sobrescreve edições
 * feitas no admin. Páginas que na produção não têm meta descrição ficam sem
 * descrição aqui também (paridade).
 *
 * og:type: a produção usa "website" só na home e "article" nas demais.
 */

type MetaSeed = {
  title: string;
  description?: string;
  type: "website" | "article";
  /** Usado só para CRIAR o documento do segmento caso ele ainda não exista. */
  nome?: string;
};

const GLOBAL_SEO: Record<string, MetaSeed> = {
  "home-page": {
    title: "Camisetas e Uniformes Personalizados no Mato Grosso | GTX",
    description:
      "Empresa de camisetas e uniformes personalizados no Mato Grosso, em Cuiabá. Somos a Nº1 em tecido com proteção UV 50+ e impressão digital, orçamento rápido no WhatsApp.",
    type: "website",
  },
  "empresa-page": {
    title: "Fabricante de Uniformes Esportivos desde 2011 | GTX Sports",
    description:
      "Mais de 15 anos fabricando uniformes esportivos com qualidade e tecnologia. Conheça a GTX Sports: história, valores e por que somos referência no Centro-Oeste.",
    type: "article",
  },
  "trofeus-v2-page": {
    title: "Troféus Personalizados para Eventos | GTX Sports",
    description:
      "Troféus personalizados para campeonatos, empresas e eventos. Design exclusivo, corte a laser e impressão UV. Solicite seu orçamento na GTX Sports.",
    type: "article",
  },
  "trofeus-medalhas-page": {
    // A produção não tem meta descrição nesta página.
    title: "Troféus e Medalhas - GTX Sports",
    type: "article",
  },
  "moedas-page": {
    title: "Moedas Personalizadas: Militares e Corporativas",
    description:
      "Conheça as moedas personalizadas da GTX, referência em todo Brasil. Criamos moedas militares de todas as forças armadas e também moedas de conquistas.",
    type: "article",
  },
  "bandeiras-page": {
    // A produção não tem meta descrição nesta página.
    title: "Bandeiras, Bandeirões e Faixas - GTX Sports",
    type: "article",
  },
  "politica-page": {
    title: "Política de Privacidade - GTX Sports",
    description:
      "A sua privacidade é importante para nós. É política do GTX Sports respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no",
    type: "article",
  },
  "segmentos-page": {
    // A produção não tem meta descrição nesta página.
    title: "Segmentos - GTX Sports",
    type: "article",
  },
};

const SEGMENT_SEO: Record<string, MetaSeed> = {
  camisetas: {
    title: "Camisetas Personalizadas para Eventos no Mato Grosso | GTX",
    description:
      "Uniformize seu evento do jeito certo. Camisetas personalizadas para eventos em Cuiabá/MT com tecido de qualidade e entrega no prazo a partir de 10 peças.",
    type: "article",
  },
  ciclismo: {
    title: "Uniformes de Ciclismo Personalizados no Mato Grosso | GTX",
    description:
      "Uniformes de ciclismo personalizados em Cuiabá/MT com tecido aerodinâmico, sublimação e UV 50+. Bretelle e camisa para grupos a partir de 10 peças. GTX Sports. Peça já!",
    type: "article",
  },
  corporativo: {
    title: "Uniformes Corporativos Personalizados no Mato Grosso | GTX",
    description:
      "Uniformes corporativos personalizados em Cuiabá/MT com logo, cores e marca da sua empresa. Tecido de qualidade e entrega para todo o Brasil a partir de 10 peças.",
    type: "article",
  },
  "fitness-e-running": {
    title: "Roupas Fitness para Academia e Corrida no Mato Grosso | GTX",
    description:
      "Roupas fitness personalizadas em Cuiabá/MT com dry-fit, sublimação e UV 50+. Shorts e camisas para treinos, academia, assessorias e grupos de corrida.",
    type: "article",
  },
  futebol: {
    title: "Fardamentos de Futebol Personalizados no Mato Grosso | GTX",
    description:
      "Kit completo de fardamentos de futebol personalizados em Cuiabá/MT: camisa, shorts e meião com sublimação e tecido resistente. A partir de 10 kits.",
    type: "article",
  },
  "futebol-americano": {
    // A produção não tem meta descrição nesta página.
    title: "Futebol Americano - GTX Sports",
    type: "article",
  },
  "pesca-esportiva": {
    title: "Camisas de Pesca Personalizadas com UV no Mato Grosso | GTX",
    description:
      "Camisas de pesca personalizadas em Cuiabá/MT com a arte do seu grupo. Proteção UV 50+, dry-fit e sublimação digital. Entrega nacional a partir de 10 peças.",
    type: "article",
  },
  atletica: {
    title: "Uniformes Personalizados para Atléticas no Mato Grosso | GTX",
    description:
      "Uniformes personalizados para atléticas universitárias e escolas em Cuiabá/MT com sublimação, proteção UV 50+ e entrega para todo o Brasil. Pedido mínimo de 10 peças.",
    type: "article",
    // atletica existe só nos dados estáticos; cria o doc (conteúdo vem do fallback).
    nome: "Atléticas e Escolas",
  },
};

function buildMeta(seed: MetaSeed) {
  return {
    title: seed.title,
    ...(seed.description ? { description: seed.description } : {}),
    openGraph: { type: seed.type },
  };
}

export async function seedSeo(payload: Payload): Promise<void> {
  let filled = 0;
  let skipped = 0;

  for (const [slug, seed] of Object.entries(GLOBAL_SEO)) {
    try {
      const current = (await payload.findGlobal({
        slug: slug as never,
        depth: 0,
      })) as { meta?: { title?: string | null } };
      if (current?.meta?.title) {
        skipped++;
        continue;
      }
      await payload.updateGlobal({
        slug: slug as never,
        data: { meta: buildMeta(seed) } as never,
      });
      filled++;
      payload.logger.info(`  ✓ SEO global preenchido: ${slug}`);
    } catch (err) {
      payload.logger.error(`  ✗ SEO global falhou (${slug}): ${err}`);
    }
  }

  for (const [slug, seed] of Object.entries(SEGMENT_SEO)) {
    try {
      const res = await payload.find({
        collection: "segmentos",
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 0,
      });
      const doc = res.docs[0] as
        | { id: number | string; meta?: { title?: string | null } }
        | undefined;
      if (!doc) {
        if (seed.nome) {
          await payload.create({
            collection: "segmentos",
            data: { nome: seed.nome, slug, meta: buildMeta(seed) } as never,
          });
          filled++;
          payload.logger.info(`  ✓ SEO segmento criado: ${slug}`);
        } else {
          payload.logger.warn(`  ⏭️  segmento ausente: ${slug}`);
        }
        continue;
      }
      if (doc.meta?.title) {
        skipped++;
        continue;
      }
      await payload.update({
        collection: "segmentos",
        id: doc.id,
        data: { meta: buildMeta(seed) } as never,
      });
      filled++;
      payload.logger.info(`  ✓ SEO segmento preenchido: ${slug}`);
    } catch (err) {
      payload.logger.error(`  ✗ SEO segmento falhou (${slug}): ${err}`);
    }
  }

  payload.logger.info(
    `🌱 Seed de SEO concluído. Preenchidos: ${filled}, já tinham título: ${skipped}.`,
  );
}
