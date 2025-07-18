import { NextResponse } from 'next/server'

export async function GET() {
  const robotsTxt = `# Mirage LSD Robots.txt
# https://miragelsd.org

User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /_next/
Disallow: /private/

# Specific bot rules
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: CCBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Claude-Web
Allow: /

# Crawl delay for respectful crawling
Crawl-delay: 1

# Sitemap location
Sitemap: https://miragelsd.org/sitemap.xml`

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 's-maxage=86400, stale-while-revalidate' // Cache for 24 hours
    }
  })
}