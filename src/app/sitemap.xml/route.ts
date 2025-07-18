import { NextResponse } from 'next/server'

const baseUrl = 'https://miragelsd.org'

const staticPages = [
  '',
  '/download',
  '/download/windows',
  '/download/linux',
  '/download/mac',
  '/download/changelog',
  '/guides',
  '/guides/beginners',
  '/guides/advanced-techniques',
  '/guides/research-review',
  '/guides/faq',
  '/resources',
  '/resources/whitepapers',
  '/resources/datasets',
  '/resources/press-kit',
  '/blog',
  '/blog/news',
  '/blog/insights',
  '/community',
  '/community/discord',
  '/community/twitter-feed',
  '/community/submission-rules',
  '/api/docs'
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