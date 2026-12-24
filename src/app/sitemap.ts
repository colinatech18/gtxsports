import type { MetadataRoute } from 'next';

const BASE_URL = 'https://gtxsports.com.br';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/segmentos/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/empresa/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/trofeu/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/trofeus-e-medalhas/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/moedas-personalizadas/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/bandeiras-bandeiroes-e-faixas/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/futebol-americano/`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/comunicacao-visual-tecido/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/politica-de-privacidade/`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const segmentos = [
    'camisetas',
    'atletica',
    'ciclismo',
    'corporativo',
    'fitness-e-running',
    'futebol',
    'pesca-esportiva',
  ];

  const segmentPages: MetadataRoute.Sitemap = segmentos.map((slug) => ({
    url: `${BASE_URL}/segmentos/${slug}/`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [...staticPages, ...segmentPages];
}
