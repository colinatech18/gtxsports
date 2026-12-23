import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPayload } from 'payload';
import configPromise from '@/payload.config';
import { buildMetadata } from '@/lib/seo';
import { SEGMENTS } from './segmentosData';
import SegmentoContent from './SegmentoContent';
import type { SegmentData } from './segmentosData';

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

const SEGMENT_SEO: Record<string, { title: string; description?: string }> = {
  'camisetas': {
    title: 'Camisetas Personalizadas para Eventos no Mato Grosso | GTX',
    description: 'Uniformize seu evento do jeito certo. Camisetas personalizadas para eventos em Cuiabá/MT com tecido de qualidade e entrega no prazo a partir de 10 peças.',
  },
  'ciclismo': {
    title: 'Uniformes de Ciclismo Personalizados no Mato Grosso | GTX',
    description: 'Uniformes de ciclismo personalizados em Cuiabá/MT com tecido aerodinâmico, sublimação e UV 50+. Bretelle e camisa para grupos a partir de 10 peças. GTX Sports. Peça já!',
  },
  'corporativo': {
    title: 'Uniformes Corporativos Personalizados no Mato Grosso | GTX',
    description: 'Uniformes corporativos personalizados em Cuiabá/MT com logo, cores e marca da sua empresa. Tecido de qualidade e entrega para todo o Brasil a partir de 10 peças.',
  },
  'fitness-e-running': {
    title: 'Roupas Fitness para Academia e Corrida no Mato Grosso | GTX',
    description: 'Roupas fitness personalizadas em Cuiabá/MT com dry-fit, sublimação e UV 50+. Shorts e camisas para treinos, academia, assessorias e grupos de corrida.',
  },
  'futebol': {
    title: 'Fardamentos de Futebol Personalizados no Mato Grosso | GTX',
    description: 'Kit completo de fardamentos de futebol personalizados em Cuiabá/MT: camisa, shorts e meião com sublimação e tecido resistente. A partir de 10 kits.',
  },
  'futebol-americano': {
    title: 'Futebol Americano - GTX Sports',
  },
  'pesca-esportiva': {
    title: 'Camisas de Pesca Personalizadas com UV no Mato Grosso | GTX',
    description: 'Camisas de pesca personalizadas em Cuiabá/MT com a arte do seu grupo. Proteção UV 50+, dry-fit e sublimação digital. Entrega nacional a partir de 10 peças.',
  },
  'atletica': {
    title: 'Uniformes Personalizados para Atléticas no Mato Grosso | GTX',
    description: 'Camisetas e uniformes personalizados para atléticas universitárias e escolas em Cuiabá/MT. Brasão, cores e identidade da sua atlética com sublimação e proteção UV 50+. A partir de 20 peças.',
  },
};

export function generateStaticParams() {
  return Object.keys(SEGMENTS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = SEGMENTS[slug];
  if (!data) return { title: 'Segmento — GTX Sports' };

  const segSeo = SEGMENT_SEO[slug];
  const fallbackTitle = segSeo?.title ?? `${slug} — GTX Sports`;
  const fallbackDesc = segSeo?.description ?? data.heroDesc;

  try {
    const payload = await getPayload({ config: configPromise });
    const docs = await payload.find({ collection: 'segmentos', where: { slug: { equals: slug } }, limit: 1 });
    const doc = docs.docs[0] as Record<string, unknown> | undefined;
    return buildMetadata({
      fallbackTitle,
      fallbackDescription: fallbackDesc,
      path: `/segmentos/${slug}`,
      seo: doc?.seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle,
      fallbackDescription: fallbackDesc,
      path: `/segmentos/${slug}`,
    });
  }
}

function mapPayloadToSegment(doc: Record<string, unknown>, fallback: SegmentData): SegmentData {
  const hero = (doc.hero ?? {}) as Record<string, unknown>;
  const logos = (doc.logos ?? {}) as Record<string, unknown>;
  const stats = (doc.stats ?? {}) as Record<string, unknown>;
  const processo = (doc.processo ?? {}) as Record<string, unknown>;
  const galeria = (doc.galeria ?? {}) as Record<string, unknown>;
  const destaques = (doc.destaques ?? {}) as Record<string, unknown>;
  const prova = (doc.prova ?? {}) as Record<string, unknown>;
  const vitrine = (doc.vitrine ?? {}) as Record<string, unknown>;
  const simuladorCta = (doc.simuladorCta ?? {}) as Record<string, unknown>;
  const faq = (doc.faq ?? {}) as Record<string, unknown>;
  const ctaFinal = (doc.ctaFinal ?? {}) as Record<string, unknown>;
  const tecnologia = (doc.tecnologia ?? {}) as Record<string, unknown>;
  const segmentoFit = (doc.segmentoFit ?? {}) as Record<string, unknown>;

  const mapped: SegmentData = {
    ...fallback,
    slug: (doc.slug as string) ?? fallback.slug,
    waText: (doc.waTexto as string) ?? fallback.waText,
    isExtended: (doc.isExtended as boolean) ?? fallback.isExtended,
    minPcs: (doc.minPcs as number) ?? fallback.minPcs,

    heroImage: (hero.imagemUrl as string) ?? fallback.heroImage,
    heroTag: (hero.tag as string) ?? fallback.heroTag,
    heroTitle: (hero.titulo as string) ?? fallback.heroTitle,
    heroDesc: (hero.descricao as string) ?? fallback.heroDesc,
    heroCta: (hero.ctaTexto as string) ?? fallback.heroCta,
    heroSimText: (hero.simuladorTexto as string) ?? fallback.heroSimText,
    simLink: (hero.simuladorLink as string) ?? fallback.simLink,

    logosTitle: (logos.titulo as string) ?? fallback.logosTitle,

    statsTitle: (stats.titulo as string) ?? fallback.statsTitle,
    stats: Array.isArray(stats.itens) && stats.itens.length > 0
      ? (stats.itens as { num: string; label: string }[])
      : fallback.stats,
    statsBottomText: (stats.rodape as string) ?? fallback.statsBottomText,

    processTag: (processo.tag as string) ?? fallback.processTag,
    processTitle: (processo.titulo as string) ?? fallback.processTitle,
    processSteps: Array.isArray(processo.etapas) && processo.etapas.length > 0
      ? (processo.etapas as { icon: string; label: string; desc: string }[]).map((e) => ({
          icon: (e as Record<string, string>).icone ?? e.icon ?? 'file',
          label: e.label,
          desc: (e as Record<string, string>).desc ?? '',
        }))
      : fallback.processSteps,

    hasGalleryCarousel: (galeria.ativo as boolean) ?? fallback.hasGalleryCarousel,
    galleryTag: (galeria.tag as string) ?? fallback.galleryTag,
    galleryTitle: (galeria.titulo as string) ?? fallback.galleryTitle,
    galleryDesc: (galeria.descricao as string) ?? fallback.galleryDesc,

    benefitsTitle: (destaques.titulo as string) ?? fallback.benefitsTitle,
    benefitsSubtitle: (destaques.descricao as string) ?? fallback.benefitsSubtitle,
    benefits: Array.isArray(destaques.itens) && destaques.itens.length > 0
      ? (destaques.itens as { titulo: string; desc: string }[]).map((i) => ({
          title: i.titulo,
          desc: i.desc ?? '',
        }))
      : fallback.benefits,

    proofTitle: (prova.titulo as string) ?? fallback.proofTitle,
    proofDesc: (prova.descricao as string) ?? fallback.proofDesc,
    proofQuote: (prova.citacao as string) ?? fallback.proofQuote,
    proofAuthor: (prova.autor as string) ?? fallback.proofAuthor,
    proofRole: (prova.cargo as string) ?? fallback.proofRole,

    showcaseTitle: (vitrine.titulo as string) ?? fallback.showcaseTitle,
    showcaseItems: Array.isArray(vitrine.itens) && vitrine.itens.length > 0
      ? (vitrine.itens as { titulo: string; descricao: string }[]).map((i) => ({
          title: i.titulo,
          desc: i.descricao ?? '',
        }))
      : fallback.showcaseItems,
    showcaseImages: Array.isArray(vitrine.imagens) && vitrine.imagens.length > 0
      ? (vitrine.imagens as { url: string }[]).map((i) => i.url ?? '')
      : fallback.showcaseImages,

    simTitle: (simuladorCta.titulo as string) ?? fallback.simTitle,
    simDesc: (simuladorCta.descricao as string) ?? fallback.simDesc,

    faqTitle: (faq.titulo as string) ?? fallback.faqTitle,
    faqDesc: (faq.descricao as string) ?? fallback.faqDesc,
    faqs: Array.isArray(faq.perguntas) && faq.perguntas.length > 0
      ? (faq.perguntas as { pergunta: string; resposta: string }[]).map((p) => ({
          q: p.pergunta,
          a: p.resposta ?? '',
        }))
      : fallback.faqs,

    fctaTitle: (ctaFinal.titulo as string) ?? fallback.fctaTitle,
  };

  if (hero.videoUrl) mapped.heroVideo = hero.videoUrl as string;
  if (processo.imagemUrl) mapped.processImage = processo.imagemUrl as string;
  if (destaques.imagemUrl) mapped.benImage = destaques.imagemUrl as string;

  if (tecnologia.titulo) {
    mapped.techImage = (tecnologia.imagemUrl as string) ?? fallback.techImage;
    mapped.techTag = (tecnologia.tag as string) ?? fallback.techTag;
    mapped.techTitle = (tecnologia.titulo as string) ?? fallback.techTitle;
    mapped.techDesc = (tecnologia.descricao as string) ?? fallback.techDesc;
    if (Array.isArray(tecnologia.features) && tecnologia.features.length > 0) {
      mapped.techFeatures = (tecnologia.features as { icone: string; titulo: string; descricao: string }[]).map((f) => ({
        icon: f.icone,
        ttl: f.titulo,
        desc: f.descricao,
      }));
    }
  }

  if (segmentoFit.titulo) {
    mapped.segfitTitle = (segmentoFit.titulo as string) ?? fallback.segfitTitle;
    mapped.segfitSubtitle = (segmentoFit.subtitulo as string) ?? fallback.segfitSubtitle;
    if (Array.isArray(segmentoFit.tabs) && segmentoFit.tabs.length > 0) {
      const tabs: Record<string, { tabLabel: string; tabIcon: string; panelTitle: string; image: string; features: { t: string; d: string }[] }> = {};
      for (const tab of segmentoFit.tabs as { chave: string; tabLabel: string; tabIcon: string; panelTitle: string; imagemUrl: string; features: { titulo: string; descricao: string }[] }[]) {
        tabs[tab.chave] = {
          tabLabel: tab.tabLabel,
          tabIcon: tab.tabIcon,
          panelTitle: tab.panelTitle,
          image: tab.imagemUrl,
          features: (tab.features ?? []).map((f) => ({ t: f.titulo, d: f.descricao })),
        };
      }
      mapped.segmentsTabs = tabs;
    }
  }

  return mapped;
}

export default async function SegmentoPage({ params }: Props) {
  const { slug } = await params;
  const fallback = SEGMENTS[slug];
  if (!fallback) notFound();

  let data = fallback;
  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({
      collection: 'segmentos',
      where: { slug: { equals: slug } },
      limit: 1,
    });
    if (result.docs.length > 0) {
      data = mapPayloadToSegment(result.docs[0] as unknown as Record<string, unknown>, fallback);
    }
  } catch { /* use hardcoded fallback */ }

  return <SegmentoContent data={data} />;
}
