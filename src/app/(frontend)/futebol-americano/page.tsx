import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@/lib/seo';
import { WebPageJsonLd } from '@/components/WebPageJsonLd';
import { loadSegment } from '../segmentos/[slug]/segmentLoader';
import SegmentoContent from '../segmentos/[slug]/SegmentoContent';

export const revalidate = 60;

// Espelha a produção: a página de Futebol Americano vive em /futebol-americano/
// (a produção redireciona /segmentos/futebol-americano para cá).
export const metadata: Metadata = buildMetadata({
  fallbackTitle: 'Futebol Americano - GTX Sports',
  path: '/futebol-americano',
  ogType: 'article',
  omitDescription: true,
});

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
