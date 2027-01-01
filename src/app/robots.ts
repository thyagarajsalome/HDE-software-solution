import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard', '/api/', '/auth/'],
    },
    sitemap: 'https://hde-software-solution.vercel.app/sitemap.xml',
  };
}
