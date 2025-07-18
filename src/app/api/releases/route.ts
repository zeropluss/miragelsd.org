import { NextResponse } from 'next/server'

const GITHUB_API_URL = 'https://api.github.com/repos/decart-ai/mirage-lsd/releases'
const CACHE_DURATION = 600 // 10 minutes

export async function GET(request: Request) {
  try {
    // Return mock data - no database needed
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