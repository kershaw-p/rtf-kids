import type { MetadataRoute } from 'next';
import { KIDS_STORIES } from '../data/stories';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://kids.root-to-fruit.faith';
  const updated = new Date('2026-12-20');

  return [
    { url: baseUrl, lastModified: updated, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/about`, lastModified: updated, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/privacy-policy`, lastModified: updated, changeFrequency: 'yearly', priority: 0.3 },
    ...KIDS_STORIES.map((story) => ({
      url: `${baseUrl}/stories/${story.slug}`,
      lastModified: updated,
      changeFrequency: 'monthly' as const,
      priority: story.videoUrl ? 0.95 : 0.85,
    })),
  ];
}
