import type { MetadataRoute } from 'next'
import { getTopRepos } from '@/lib/github'

// Dynamic sitemap generation with ISR
// Includes all static pages + dynamically fetched project info

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://pwhs.app'

    // Static pages - add more as you create new routes
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1,
        },
    ]

    // Fetch top repos for potential project pages
    // Even if you don't have individual project pages yet,
    // this structure is ready for when you add them
    try {
        const repos = await getTopRepos(10)

        // If you create individual project pages in the future:
        // e.g., /projects/[slug], uncomment and adjust:
        /*
        const projectPages: MetadataRoute.Sitemap = repos.map((repo) => ({
            url: `${baseUrl}/projects/${repo.name}`,
            lastModified: new Date(repo.updated_at),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        }))
        */

        // For now, just return static pages
        // The fetch still helps warm the cache for homepage
        return staticPages
    } catch {
        return staticPages
    }
}

// Enable ISR for sitemap - revalidate every hour
export const revalidate = 3600
