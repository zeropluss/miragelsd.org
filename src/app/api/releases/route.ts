import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

const GITHUB_API_URL = 'https://api.github.com/repos/decart-ai/mirage-lsd/releases'
const CACHE_DURATION = 600 // 10 minutes

export async function GET(request: Request) {
  try {
    // Check if we have cached releases
    const cachedReleases = await prisma.releaseCache.findMany({
      orderBy: { releaseDate: 'desc' },
      take: 10
    })

    // If cache is fresh (less than 10 minutes old), return it
    if (cachedReleases.length > 0) {
      const latestCache = cachedReleases[0]
      const cacheAge = Date.now() - latestCache.updatedAt.getTime()
      
      if (cacheAge < CACHE_DURATION * 1000) {
        return NextResponse.json({
          releases: cachedReleases.map(release => ({
            version: release.version,
            downloadUrl: release.downloadUrl,
            changelog: release.changelog,
            sha256: release.sha256,
            platform: release.platform,
            size: release.size,
            releaseDate: release.releaseDate
          })),
          cached: true
        })
      }
    }

    // Fetch fresh data from GitHub (or mock data for now)
    // In production, replace with actual GitHub API call
    const mockReleases = [
      {
        version: '1.0.2',
        downloadUrl: 'https://github.com/decart-ai/mirage-lsd/releases/download/v1.0.2/mirage-lsd-windows.exe',
        changelog: 'Fixed memory leak in real-time processing pipeline',
        sha256: 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3',
        platform: 'windows',
        size: '125MB',
        releaseDate: new Date('2025-01-15')
      },
      {
        version: '1.0.2',
        downloadUrl: 'https://github.com/decart-ai/mirage-lsd/releases/download/v1.0.2/mirage-lsd-macos.dmg',
        changelog: 'Fixed memory leak in real-time processing pipeline',
        sha256: 'b665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3',
        platform: 'mac',
        size: '130MB',
        releaseDate: new Date('2025-01-15')
      },
      {
        version: '1.0.2',
        downloadUrl: 'https://github.com/decart-ai/mirage-lsd/releases/download/v1.0.2/mirage-lsd-linux.AppImage',
        changelog: 'Fixed memory leak in real-time processing pipeline',
        sha256: 'c665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3',
        platform: 'linux',
        size: '120MB',
        releaseDate: new Date('2025-01-15')
      }
    ]

    // Update cache
    await prisma.releaseCache.deleteMany({}) // Clear old cache
    await prisma.releaseCache.createMany({
      data: mockReleases
    })

    return NextResponse.json({
      releases: mockReleases,
      cached: false
    }, {
      headers: {
        'Cache-Control': 's-maxage=600, stale-while-revalidate'
      }
    })
  } catch (error) {
    console.error('Error fetching releases:', error)
    return NextResponse.json(
      { error: 'Failed to fetch releases' },
      { status: 500 }
    )
  }
}