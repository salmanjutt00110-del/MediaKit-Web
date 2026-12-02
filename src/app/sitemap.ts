import { MetadataRoute } from 'next';
import { listGames } from '@/lib/games-store';
import { GENRE_SEO_MAP, PLATFORM_SEO_MAP, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes = [
    { url: '/', priority: 1.0, changeFrequency: 'daily' as const },
    { url: '/about', priority: 0.75, changeFrequency: 'monthly' as const },
    { url: '/faq', priority: 0.75, changeFrequency: 'weekly' as const },
    { url: '/contact', priority: 0.75, changeFrequency: 'monthly' as const },
    { url: '/privacy', priority: 0.45, changeFrequency: 'monthly' as const },
    { url: '/terms', priority: 0.45, changeFrequency: 'monthly' as const },
  ];

  const platformEntries = PLATFORM_SEO_MAP.map((p) => ({
    url: `${SITE_URL}/platforms/${p.slug}`,
    lastModified: now,
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }));

  const genreEntries = GENRE_SEO_MAP.map((g) => ({
    url: `${SITE_URL}/genres/${g.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const games = await listGames();
  const gameEntries = games.map((game) => ({
    url: `${SITE_URL}/games/${game.slug}`,
    lastModified: new Date(game.updatedAt || game.createdAt),
    changeFrequency: 'weekly' as const,
    priority: 0.95,
  }));

  const coreEntries = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.url}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  return [...coreEntries, ...platformEntries, ...genreEntries, ...gameEntries];
}
