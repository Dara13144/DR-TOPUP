import { NextRequest, NextResponse } from 'next/server'
import { lookupNickname } from '@/lib/uidLookup'
import { getAllGames } from '@/lib/gameRegistry'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { gameSlug, uid, server } = body

    if (!gameSlug || !uid) {
      return NextResponse.json({
        success: false,
        verified: false,
        error: 'Game slug and UID are required',
      }, { status: 400 })
    }

    const result = await lookupNickname(gameSlug, uid, server)

    return NextResponse.json({
      success: result.success,
      verified: result.verified,
      nickname: result.nickname,
      avatar: result.avatar,
      level: result.level,
      rank: result.rank,
      message: result.message,
    })
  } catch (error) {
    console.error('Check ID error:', error)
    return NextResponse.json({
      success: false,
      verified: false,
      error: 'Internal server error',
    }, { status: 500 })
  }
}

export async function GET() {
  const games = getAllGames()
  return NextResponse.json({
    success: true,
    games: games.map(g => ({
      slug: g.slug,
      name: g.name,
      category: g.category,
      requiresServer: g.requiresServer,
      uidMinLength: g.uidMinLength,
      uidMaxLength: g.uidMaxLength,
    })),
  })
}
