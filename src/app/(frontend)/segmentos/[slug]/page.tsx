import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPayload } from 'payload';
import configPromise from '@/payload.config';
import { buildMetadata } from '@/lib/seo';
import { WebPageJsonLd } from '@/components/WebPageJsonLd';
import { SEGMENTS } from './segmentosData';
import SegmentoContent from './SegmentoContent';
import { loadSegment } from './segmentLoader';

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
    description: 'Uniformes personalizados para atléticas universitárias e escolas em Cuiabá/MT com sublimação, proteção UV 50+ e entrega para todo o Brasil. Pedido mínimo de 10 peças.',
  },
};

// Fonte única do título de fallback de cada segmento, para que o <title>
// (buildMetadata) e o WebPage JSON-LD (name) nunca divirjam.
function resolveSegmentTitle(slug: string): string {
  return SEGMENT_SEO[slug]?.title ?? `${slug} — GTX Sports`;
}

export function generateStaticParams() {
  // futebol-americano é servido na rota própria /futebol-americano/ (espelha a produção),
  // então fica fora da rota dinâmica de segmentos.
  return Object.keys(SEGMENTS)
    .filter((slug) => slug !== 'futebol-americano')
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = SEGMENTS[slug];
  if (!data) return { title: 'Segmento — GTX Sports' };

  const segSeo = SEGMENT_SEO[slug];
  const fallbackTitle = resolveSegmentTitle(slug);
  const fallbackDesc = segSeo?.description ?? data.heroDesc;

  try {
    const payload = await getPayload({ config: configPromise });
    const docs = await payload.find({ collection: 'segmentos', where: { slug: { equals: slug } }, limit: 1 });
    const doc = docs.docs[0] as Record<string, unknown> | undefined;
    return buildMetadata({
      fallbackTitle,
      fallbackDescription: fallbackDesc,
      path: `/segmentos/${slug}`,
      ogType: 'article',
      seo: doc?.seo as Parameters<typeof buildMetadata>[0]["seo"],
    });
  } catch {
    return buildMetadata({
      fallbackTitle,
      fallbackDescription: fallbackDesc,
      path: `/segmentos/${slug}`,
      ogType: 'article',
    });
  }
}

export default async function SegmentoPage({ params }: Props) {
  const { slug } = await params;
  const data = await loadSegment(slug);
  if (!data) notFound();

  return (
    <>
      <WebPageJsonLd path={`/segmentos/${slug}/`} name={resolveSegmentTitle(slug)} />
      <SegmentoContent data={data} />
    </>
  );
}
