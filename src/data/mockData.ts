import type { Asset, Collection, GenerationJob, UserStats, StyleOption, ModelOption } from '@/types'

// ==================== Style Options ====================

export const styleOptions: StyleOption[] = [
  { id: 'pixelart', name: 'Pixel Art', description: 'Retro game-style pixel graphics', icon: 'grid-3x3' },
  { id: 'lowpoly', name: 'Low Poly', description: '3D models with minimal polygons', icon: 'box' },
  { id: 'flat', name: 'Flat Design', description: 'Clean 2D vector-style art', icon: 'square' },
  { id: 'realistic', name: 'Realistic', description: 'Photorealistic game assets', icon: 'image' },
  { id: 'anime', name: 'Anime', description: 'Japanese anime-style artwork', icon: 'palette' },
  { id: 'vector', name: 'Vector', description: 'Scalable vector graphics', icon: 'bezier-curve' },
  { id: 'voxel', name: 'Voxel', description: 'Voxel-based block art', icon: 'cubes' },
  { id: 'watercolor', name: 'Watercolor', description: 'Hand-painted watercolor style', icon: 'droplets' },
]

export const modelOptions: ModelOption[] = [
  { id: 'pixelforge-v1', name: 'PixelForge v1', description: 'Fast generation, good quality', maxResolution: '1024x1024' },
  { id: 'pixelforge-v2', name: 'PixelForge v2', description: 'High quality, slower generation', maxResolution: '2048x2048' },
  { id: 'pixelcraft-pro', name: 'PixelCraft Pro', description: 'Best for pixel art and sprites', maxResolution: '1024x1024' },
  { id: 'voxel-master', name: 'Voxel Master', description: 'Specialized for voxel/3D assets', maxResolution: '512x512x512' },
]

// ==================== Mock Assets ====================

export const mockAssets: Asset[] = [
  {
    id: 'ast-001',
    name: 'Shadow Knight',
    type: 'character',
    style: 'pixelart',
    prompt: 'A dark knight wielding a glowing sword, pixel art style, side view, game character',
    url: 'https://placehold.co/512x512/1a1a2e/00f0ff?text=Shadow+Knight',
    thumbnailUrl: 'https://placehold.co/256x256/1a1a2e/00f0ff?text=SK',
    createdAt: '2026-07-01T10:30:00Z',
    updatedAt: '2026-07-01T10:30:00Z',
    tags: ['knight', 'dark', 'sword', 'character', 'rpg'],
    width: 512,
    height: 512,
    format: 'png',
    size: 245000,
    collectionId: 'col-001',
  },
  {
    id: 'ast-002',
    name: 'Elven Archer',
    type: 'character',
    style: 'anime',
    prompt: 'Elven archer in forest, anime style, longbow, green cloak, full body portrait',
    url: 'https://placehold.co/512x512/1a1a2e/00ff88?text=Elven+Archer',
    thumbnailUrl: 'https://placehold.co/256x256/1a1a2e/00ff88?text=EA',
    createdAt: '2026-07-01T11:00:00Z',
    updatedAt: '2026-07-01T11:00:00Z',
    tags: ['elf', 'archer', 'anime', 'forest', 'rpg'],
    width: 512,
    height: 512,
    format: 'png',
    size: 312000,
    collectionId: 'col-001',
  },
  {
    id: 'ast-003',
    name: 'Crystal Cave',
    type: 'environment',
    style: 'lowpoly',
    prompt: 'Underground crystal cave with glowing purple crystals, low poly 3D style',
    url: 'https://placehold.co/1024x768/1a1a2e/7c3aed?text=Crystal+Cave',
    thumbnailUrl: 'https://placehold.co/256x192/1a1a2e/7c3aed?text=CC',
    createdAt: '2026-07-01T14:00:00Z',
    updatedAt: '2026-07-01T14:00:00Z',
    tags: ['cave', 'crystal', 'underground', 'environment', 'lowpoly'],
    width: 1024,
    height: 768,
    format: 'jpg',
    size: 521000,
    collectionId: 'col-002',
  },
  {
    id: 'ast-004',
    name: 'Dragon Boss',
    type: 'character',
    style: 'realistic',
    prompt: 'Epic red dragon breathing fire, realistic style, cinematic lighting, game boss concept',
    url: 'https://placehold.co/1024x1024/1a1a2e/ff2244?text=Dragon+Boss',
    thumbnailUrl: 'https://placehold.co/256x256/1a1a2e/ff2244?text=DB',
    createdAt: '2026-07-02T09:00:00Z',
    updatedAt: '2026-07-02T09:00:00Z',
    tags: ['dragon', 'boss', 'fire', 'epic', 'fantasy'],
    width: 1024,
    height: 1024,
    format: 'png',
    size: 890000,
  },
  {
    id: 'ast-005',
    name: 'Health Potion',
    type: 'prop',
    style: 'pixelart',
    prompt: 'Red health potion in a glass bottle, pixel art, item icon, game UI',
    url: 'https://placehold.co/128x128/1a1a2e/ff00aa?text=Potion',
    thumbnailUrl: 'https://placehold.co/128x128/1a1a2e/ff00aa?text=P',
    createdAt: '2026-07-02T10:00:00Z',
    updatedAt: '2026-07-02T10:00:00Z',
    tags: ['potion', 'health', 'item', 'consumable', 'ui'],
    width: 128,
    height: 128,
    format: 'png',
    size: 32000,
    collectionId: 'col-003',
  },
  {
    id: 'ast-006',
    name: 'Magic Staff',
    type: 'prop',
    style: 'flat',
    prompt: 'Enchanted wooden staff with glowing crystal orb, flat design, game item',
    url: 'https://placehold.co/256x512/1a1a2e/00f0ff?text=Magic+Staff',
    thumbnailUrl: 'https://placehold.co/128x256/1a1a2e/00f0ff?text=MS',
    createdAt: '2026-07-02T11:30:00Z',
    updatedAt: '2026-07-02T11:30:00Z',
    tags: ['staff', 'magic', 'weapon', 'crystal', 'fantasy'],
    width: 256,
    height: 512,
    format: 'png',
    size: 45000,
    collectionId: 'col-003',
  },
  {
    id: 'ast-007',
    name: 'Ancient Ruins',
    type: 'environment',
    style: 'voxel',
    prompt: 'Overgrown ancient temple ruins in jungle, voxel block style, isometric view',
    url: 'https://placehold.co/800x600/1a1a2e/ff6600?text=Ancient+Ruins',
    thumbnailUrl: 'https://placehold.co/256x192/1a1a2e/ff6600?text=AR',
    createdAt: '2026-07-02T14:00:00Z',
    updatedAt: '2026-07-02T14:00:00Z',
    tags: ['ruins', 'temple', 'jungle', 'voxel', 'isometric'],
    width: 800,
    height: 600,
    format: 'png',
    size: 634000,
    collectionId: 'col-002',
  },
  {
    id: 'ast-008',
    name: 'UI Button Set',
    type: 'ui',
    style: 'flat',
    prompt: 'Set of game UI buttons, flat design, various colors, hover and pressed states',
    url: 'https://placehold.co/512x256/1a1a2e/00ff88?text=UI+Buttons',
    thumbnailUrl: 'https://placehold.co/256x128/1a1a2e/00ff88?text=UI',
    createdAt: '2026-07-03T08:00:00Z',
    updatedAt: '2026-07-03T08:00:00Z',
    tags: ['ui', 'buttons', 'interface', 'menu', 'hud'],
    width: 512,
    height: 256,
    format: 'png',
    size: 78000,
  },
  {
    id: 'ast-009',
    name: 'Forest Sprite Sheet',
    type: 'spritesheet',
    style: 'pixelart',
    prompt: 'Pixel art forest tileset with trees, grass, water, and paths, 16x16 tiles',
    url: 'https://placehold.co/1024x1024/1a1a2e/00f0ff?text=Forest+Sprites',
    thumbnailUrl: 'https://placehold.co/256x256/1a1a2e/00f0ff?text=FS',
    createdAt: '2026-07-03T09:30:00Z',
    updatedAt: '2026-07-03T09:30:00Z',
    tags: ['tileset', 'forest', 'spritesheet', 'pixelart', 'tiles'],
    width: 1024,
    height: 1024,
    format: 'png',
    size: 456000,
    collectionId: 'col-002',
  },
  {
    id: 'ast-010',
    name: 'Cyberpunk City',
    type: 'environment',
    style: 'pixelart',
    prompt: 'Cyberpunk cityscape at night with neon signs, rain, pixel art, wide panorama',
    url: 'https://placehold.co/1024x512/1a1a2e/ff00aa?text=Cyberpunk+City',
    thumbnailUrl: 'https://placehold.co/256x128/1a1a2e/ff00aa?text=CP',
    createdAt: '2026-07-03T12:00:00Z',
    updatedAt: '2026-07-03T12:00:00Z',
    tags: ['cyberpunk', 'city', 'neon', 'night', 'panorama'],
    width: 1024,
    height: 512,
    format: 'jpg',
    size: 390000,
  },
  {
    id: 'ast-011',
    name: 'Sword Icon Set',
    type: 'icon',
    style: 'vector',
    prompt: 'Collection of sword icons, vector style, various types, transparent background',
    url: 'https://placehold.co/256x256/1a1a2e/00f0ff?text=Swords',
    thumbnailUrl: 'https://placehold.co/128x128/1a1a2e/00f0ff?text=SW',
    createdAt: '2026-07-03T15:00:00Z',
    updatedAt: '2026-07-03T15:00:00Z',
    tags: ['sword', 'weapon', 'icon', 'vector', 'collection'],
    width: 256,
    height: 256,
    format: 'svg',
    size: 12000,
  },
  {
    id: 'ast-012',
    name: 'Water Elemental',
    type: 'character',
    style: 'watercolor',
    prompt: 'Water elemental spirit, flowing water form, blue and cyan tones, hand-painted',
    url: 'https://placehold.co/512x512/1a1a2e/00f0ff?text=Water+Elemental',
    thumbnailUrl: 'https://placehold.co/256x256/1a1a2e/00f0ff?text=WE',
    createdAt: '2026-07-04T10:00:00Z',
    updatedAt: '2026-07-04T10:00:00Z',
    tags: ['elemental', 'water', 'spirit', 'magic', 'fantasy'],
    width: 512,
    height: 512,
    format: 'png',
    size: 289000,
  },
  {
    id: 'ast-013',
    name: 'Space Ship Concept',
    type: 'conceptart',
    style: 'realistic',
    prompt: 'Sci-fi spaceship concept art, detailed hull, neon thrusters, space background',
    url: 'https://placehold.co/1280x720/1a1a2e/7c3aed?text=Spaceship',
    thumbnailUrl: 'https://placehold.co/256x144/1a1a2e/7c3aed?text=SS',
    createdAt: '2026-07-04T14:00:00Z',
    updatedAt: '2026-07-04T14:00:00Z',
    tags: ['spaceship', 'sci-fi', 'concept', 'space', 'detailed'],
    width: 1280,
    height: 720,
    format: 'jpg',
    size: 712000,
  },
  {
    id: 'ast-014',
    name: 'Treasure Chest',
    type: 'prop',
    style: 'lowpoly',
    prompt: 'Wooden treasure chest with gold coins and gems, low poly 3D, game ready',
    url: 'https://placehold.co/512x512/1a1a2e/ff6600?text=Treasure+Chest',
    thumbnailUrl: 'https://placehold.co/256x256/1a1a2e/ff6600?text=TC',
    createdAt: '2026-07-04T16:00:00Z',
    updatedAt: '2026-07-04T16:00:00Z',
    tags: ['chest', 'treasure', 'gold', 'prop', 'loot'],
    width: 512,
    height: 512,
    format: 'png',
    size: 178000,
    collectionId: 'col-003',
  },
  {
    id: 'ast-015',
    name: 'HUD Elements',
    type: 'ui',
    style: 'flat',
    prompt: 'Game HUD elements - health bar, mana bar, minimap, score display, futuristic style',
    url: 'https://placehold.co/800x400/1a1a2e/00ff88?text=HUD+Elements',
    thumbnailUrl: 'https://placehold.co/256x128/1a1a2e/00ff88?text=HUD',
    createdAt: '2026-07-05T09:00:00Z',
    updatedAt: '2026-07-05T09:00:00Z',
    tags: ['hud', 'ui', 'interface', 'health', 'minimap'],
    width: 800,
    height: 400,
    format: 'png',
    size: 95000,
  },
]

// ==================== Mock Collections ====================

export const mockCollections: Collection[] = [
  {
    id: 'col-001',
    name: 'Hero Characters',
    description: 'Main playable character designs for the RPG project',
    coverUrl: 'https://placehold.co/400x300/1a1a2e/00f0ff?text=Heroes',
    assetCount: 2,
    createdAt: '2026-06-15T00:00:00Z',
    tags: ['characters', 'hero', 'rpg'],
  },
  {
    id: 'col-002',
    name: 'World Environments',
    description: 'Game levels, environments, and background assets',
    coverUrl: 'https://placehold.co/400x300/1a1a2e/7c3aed?text=Environments',
    assetCount: 4,
    createdAt: '2026-06-20T00:00:00Z',
    tags: ['environments', 'levels', 'backgrounds'],
  },
  {
    id: 'col-003',
    name: 'Items & Props',
    description: 'Collectible items, weapons, and interactive objects',
    coverUrl: 'https://placehold.co/400x300/1a1a2e/ff00aa?text=Items',
    assetCount: 3,
    createdAt: '2026-06-25T00:00:00Z',
    tags: ['items', 'props', 'weapons', 'collectibles'],
  },
  {
    id: 'col-004',
    name: 'UI Components',
    description: 'User interface elements, buttons, panels, and HUD components',
    coverUrl: 'https://placehold.co/400x300/1a1a2e/00ff88?text=UI',
    assetCount: 2,
    createdAt: '2026-07-01T00:00:00Z',
    tags: ['ui', 'hud', 'interface'],
  },
]

// ==================== Mock Generation History ====================

export const mockGenerationHistory: GenerationJob[] = [
  {
    id: 'gen-001',
    prompt: 'A dark knight wielding a glowing sword, pixel art style',
    style: 'pixelart',
    model: 'pixelforge-v2',
    status: 'completed',
    imageUrl: 'https://placehold.co/512x512/1a1a2e/00f0ff?text=Shadow+Knight',
    createdAt: '2026-07-01T10:25:00Z',
    completedAt: '2026-07-01T10:30:00Z',
    progress: 100,
  },
  {
    id: 'gen-002',
    prompt: 'Elven archer in forest, anime style, longbow, green cloak',
    style: 'anime',
    model: 'pixelforge-v1',
    status: 'completed',
    imageUrl: 'https://placehold.co/512x512/1a1a2e/00ff88?text=Elven+Archer',
    createdAt: '2026-07-01T10:55:00Z',
    completedAt: '2026-07-01T11:00:00Z',
    progress: 100,
  },
  {
    id: 'gen-003',
    prompt: 'Underground crystal cave with glowing purple crystals, low poly',
    style: 'lowpoly',
    model: 'pixelforge-v2',
    status: 'completed',
    imageUrl: 'https://placehold.co/1024x768/1a1a2e/7c3aed?text=Crystal+Cave',
    createdAt: '2026-07-01T13:50:00Z',
    completedAt: '2026-07-01T14:00:00Z',
    progress: 100,
  },
  {
    id: 'gen-004',
    prompt: 'Epic red dragon breathing fire, realistic style, cinematic lighting',
    style: 'realistic',
    model: 'pixelcraft-pro',
    status: 'completed',
    imageUrl: 'https://placehold.co/1024x1024/1a1a2e/ff2244?text=Dragon+Boss',
    createdAt: '2026-07-02T08:50:00Z',
    completedAt: '2026-07-02T09:00:00Z',
    progress: 100,
  },
  {
    id: 'gen-005',
    prompt: 'Cyberpunk hacker character, neon accents, futuristic hoodie',
    style: 'anime',
    model: 'pixelforge-v2',
    status: 'generating',
    createdAt: '2026-07-06T08:00:00Z',
    progress: 67,
  },
  {
    id: 'gen-006',
    prompt: 'Medieval village with thatched roofs and cobblestone streets',
    style: 'voxel',
    model: 'voxel-master',
    status: 'queued',
    createdAt: '2026-07-06T08:05:00Z',
    progress: 0,
  },
]

// ==================== Mock User Stats ====================

export const mockUserStats: UserStats = {
  totalAssets: 15,
  totalCollections: 4,
  totalGenerations: 56,
  storageUsed: 4872000,
  storageLimit: 104857600,
  recentActivity: [
    {
      id: 'act-001',
      type: 'generation',
      message: 'Generated "Cyberpunk Hacker" with PixelForge v2',
      timestamp: '2026-07-06T08:00:00Z',
      assetId: 'ast-generating-001',
    },
    {
      id: 'act-002',
      type: 'collection',
      message: 'Created "UI Components" collection',
      timestamp: '2026-07-01T00:00:00Z',
    },
    {
      id: 'act-003',
      type: 'generation',
      message: 'Generated "HUD Elements" UI asset pack',
      timestamp: '2026-07-05T09:00:00Z',
      assetId: 'ast-015',
    },
    {
      id: 'act-004',
      type: 'export',
      message: 'Exported "Shadow Knight" as .png (512x512)',
      timestamp: '2026-07-04T18:00:00Z',
      assetId: 'ast-001',
    },
    {
      id: 'act-005',
      type: 'generation',
      message: 'Generated "Space Ship Concept" with PixelForge v2',
      timestamp: '2026-07-04T14:00:00Z',
      assetId: 'ast-013',
    },
    {
      id: 'act-006',
      type: 'edit',
      message: 'Updated tags on "Treasure Chest"',
      timestamp: '2026-07-04T16:30:00Z',
      assetId: 'ast-014',
    },
  ],
}

// ==================== Helper Functions ====================

export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatRelativeTime(dateString: string): string {
  const now = new Date()
  const date = new Date(dateString)
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return formatDate(dateString)
}

export function getAssetTypeColor(type: string): string {
  const colors: Record<string, string> = {
    character: '#00f0ff',
    environment: '#7c3aed',
    prop: '#ff6600',
    ui: '#00ff88',
    icon: '#ff00aa',
    spritesheet: '#ffdd00',
    conceptart: '#ff2244',
  }
  return colors[type] || '#8888aa'
}

export function getStyleColor(style: string): string {
  const colors: Record<string, string> = {
    pixelart: '#00f0ff',
    lowpoly: '#7c3aed',
    flat: '#00ff88',
    realistic: '#ff6600',
    anime: '#ff00aa',
    vector: '#ffdd00',
    voxel: '#ff2244',
    watercolor: '#00ccff',
  }
  return colors[style] || '#8888aa'
}
