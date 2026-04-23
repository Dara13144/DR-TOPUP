export interface GameInfo {
  id: number
  name: string
  slug: string
  category: string
  requiresServer: boolean
  uidPattern: RegExp
  uidMinLength: number
  uidMaxLength: number
  mockNames: string[]
}

export const gameRegistry: Record<string, GameInfo> = {
  mlbb: {
    id: 1,
    name: 'Mobile Legends',
    slug: 'mlbb',
    category: 'MOBA',
    requiresServer: true,
    uidPattern: /^\d{9,12}$/,
    uidMinLength: 9,
    uidMaxLength: 12,
    mockNames: ['GamerPro', 'LegendKiller', 'DarkLord', 'DiamondMaster', 'ML_Champion'],
  },
  freefire: {
    id: 2,
    name: 'Free Fire',
    slug: 'freefire',
    category: 'Battle Royale',
    requiresServer: false,
    uidPattern: /^\d{8,15}$/,
    uidMinLength: 8,
    uidMaxLength: 15,
    mockNames: ['FF_Elite', 'HeadshotKing', 'BattleMaster', 'SurvivorPro', 'FF_Sniper'],
  },
  pubg: {
    id: 3,
    name: 'PUBG Mobile',
    slug: 'pubg',
    category: 'Battle Royale',
    requiresServer: false,
    uidPattern: /^\d{8,15}$/,
    uidMinLength: 8,
    uidMaxLength: 15,
    mockNames: ['PUBG_Warrior', 'ChickenDinner', 'SniperElite', 'BattleRoyale', 'PUBG_Legend'],
  },
  genshin: {
    id: 4,
    name: 'Genshin Impact',
    slug: 'genshin',
    category: 'RPG',
    requiresServer: false,
    uidPattern: /^\d{9}$/,
    uidMinLength: 9,
    uidMaxLength: 9,
    mockNames: ['Traveler', 'LumineMain', 'AetherMain', 'GanyuLover', 'ArchonHunter'],
  },
  valorant: {
    id: 5,
    name: 'Valorant',
    slug: 'valorant',
    category: 'FPS',
    requiresServer: false,
    uidPattern: /^[A-Z0-9]{3,8}#[A-Z0-9]{3,5}$/i,
    uidMinLength: 5,
    uidMaxLength: 20,
    mockNames: ['Valorant_Pro', 'JettMain', 'PhoenixPlayer', 'SageHealer', 'RazeExplosive'],
  },
}

export function getGameBySlug(slug: string): GameInfo | null {
  return gameRegistry[slug.toLowerCase()] || null
}

export function getAllGames(): GameInfo[] {
  return Object.values(gameRegistry)
}
