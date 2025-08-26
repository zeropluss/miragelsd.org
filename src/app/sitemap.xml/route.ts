import { NextResponse } from 'next/server'

const baseUrl = 'https://miragelsd.org'

const staticPages = [
  '',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/blog',
  '/blog/future-ai-video-trends',
  '/blog/comparative-analysis-competitors',
  '/blog/security-privacy-ai-video',
  '/blog/creative-industries-transformation',
  '/blog/enterprise-deployment-strategies',
  '/blog/understanding-live-stream-diffusion',
  '/blog/cuda-optimization-techniques',
  '/blog/ai-video-generation-applications',
  '/blog/performance-benchmarks-analysis',
  '/blog/hardware-requirements-guide',
  '/blog/real-time-ai-video-breakthrough',
  '/blog/diffusion-forcing-explained',
  '/blog/getting-started-guide'
]

function generateSitemap(pages: string[]) {
  const currentDate = new Date().toISOString()
  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${baseUrl}${page}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${page === '' ? 'daily' : 'weekly'}</changefreq>
    <priority>${page === '' ? '1.0' : page.includes('/download') ? '0.9' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`
  
  return xml
}

export async function GET() {
  const sitemap = generateSitemap(staticPages)
  
  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 's-maxage=86400, stale-while-revalidate' // Cache for 24 hours
    }
  })
}