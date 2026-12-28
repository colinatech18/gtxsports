import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPayload } from 'payload';
import configPromise from '@/payload.config';
import { getSeoMetadata } from '@/lib/seo';
import { WebPageJsonLd } from '@/components/WebPageJsonLd';
import { loadSegment } from '../segmentos/[slug]/segmentLoader';
import SegmentoContent from '../segmentos/[slug]/SegmentoContent';

export const revalidate = 60;

// Espelha a produção: a página de Futebol Americano vive em /futebol-americano/
// (a produção redireciona /segmentos/futebol-americano para cá). O SEO vem do
// documento `futebol-americano` da coleção de segmentos no Payload.
export async function generateMetadata(): Promise<Metadata> {
  const path = '/futebol-americano';
  try {
    const payload = await getPayload({ config: configPromise });
    const docs = await payload.find({
      collection: 'segmentos',
      where: { slug: { equals: 'futebol-americano' } },
      limit: 1,
    });
    const doc = docs.docs[0] as Record<string, unknown> | undefined;
    return getSeoMetadata(doc?.meta as Parameters<typeof getSeoMetadata>[0], { path });
  } catch {
    return getSeoMetadata(null, { path });
  }
}

export default async function FutebolAmericanoPage() {
  const data = await loadSegment('futebol-americano');
  if (!data) notFound();

  return (
    <>
      <WebPageJsonLd path="/futebol-americano/" name="Futebol Americano - GTX Sports" />
      <SegmentoContent data={data} />
    </>
  );
}
