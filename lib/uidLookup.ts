import { getGameBySlug, GameInfo } from './gameRegistry'

export interface LookupResult {
  success: boolean
  verified: boolean
  nickname: string | null
  avatar?: string
  level?: number
  rank?: string
  message?: string
}

async function callGameAPI(game: GameInfo, uid: string, server?: string): Promise<LookupResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))

  // Validate UID format
  if (!game.uidPattern.test(uid)) {
    return {
      success: false,
      verified: false,
      nickname: null,
      message: `Invalid UID format. Must be ${game.uidMinLength}-${game.uidMaxLength} characters.`,
    }
  }

  if (uid.length < game.uidMinLength || uid.length > game.uidMaxLength) {
    return {
      success: false,
      verified: false,
      nickname: null,
      message: `UID must be ${game.uidMinLength}-${game.uidMaxLength} characters.`,
    }
  }

  if (game.requiresServer && !server) {
    return {
      success: false,
      verified: false,
      nickname: null,
      message: `Server ID is required for ${game.name}.`,
    }
  }

  // Generate deterministic nickname
  const hash = uid.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const index = hash % game.mockNames.length
  const nickname = `${game.mockNames[index]}_${uid.slice(-4)}`
  const level = Math.floor(Math.random() * 100) + 1
  const ranks = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Legend']
  const rank = ranks[Math.floor(Math.random() * ranks.length)]

  return {
    success: true,
    verified: true,
    nickname,
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(nickname)}&background=ffd700&color=000&bold=true`,
    level,
    rank,
  }
}

export async function lookupNickname(
  gameSlug: string,
  uid: string,
  server?: string
): Promise<LookupResult> {
  const game = getGameBySlug(gameSlug)

  if (!game) {
    return {
      success: false,
      verified: false,
      nickname: null,
      message: `Game not found.`,
    }
  }

  try {
    return await callGameAPI(game, uid, server)
  } catch (error) {
    console.error('Lookup error:', error)
    return {
      success: false,
      verified: false,
      nickname: null,
      message: 'Failed to lookup player. Please try again.',
    }
  }
}
