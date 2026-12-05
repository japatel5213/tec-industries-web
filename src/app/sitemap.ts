import { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.tecindustries.in';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/products`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/products/ppr`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/products/hdpe`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/products/electrofusion`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/products/valves`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/products/pipe-support`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/products/fusion-machine`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/industries`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/quality`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/dealer`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/case-studies`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/resources`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/resources/catalog`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/resources/ppr-catalog`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/products/cooling-tower`, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...articleRoutes];
}
