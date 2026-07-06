// ==================== Asset Types ====================

export type AssetType = 'character' | 'environment' | 'prop' | 'ui' | 'icon' | 'spritesheet' | 'conceptart'
export type StyleType = 'pixelart' | 'lowpoly' | 'flat' | 'realistic' | 'anime' | 'vector' | 'voxel' | 'watercolor'
export type GenerationStatus = 'queued' | 'generating' | 'completed' | 'failed'
export type AIModel = 'pixelforge-v1' | 'pixelforge-v2' | 'pixelcraft-pro' | 'voxel-master'
export type ActivityType = 'generation' | 'upload' | 'collection' | 'export' | 'edit'
export type SortOption = 'newest' | 'oldest' | 'name' | 'type'

export interface Asset {
  id: string
  name: string
  type: AssetType
  style: StyleType
  prompt: string
  url: string
  thumbnailUrl: string
  createdAt: string
  updatedAt: string
  tags: string[]
  width: number
  height: number
  format: string
  size: number
  collectionId?: string
  metadata?: Record<string, string>
}

export interface Collection {
  id: string
  name: string
  description: string
  coverUrl: string
  assetCount: number
  createdAt: string
  tags: string[]
}

export interface GenerationJob {
  id: string
  prompt: string
  negativePrompt?: string
  style: StyleType
  model: AIModel
  status: GenerationStatus
  imageUrl?: string
  createdAt: string
  completedAt?: string
  progress: number
  error?: string
}

export interface UserStats {
  totalAssets: number
  totalCollections: number
  totalGenerations: number
  storageUsed: number
  storageLimit: number
  recentActivity: ActivityItem[]
}

export interface ActivityItem {
  id: string
  type: ActivityType
  message: string
  timestamp: string
  assetId?: string
}

export interface FilterState {
  type: AssetType | 'all'
  style: StyleType | 'all'
  search: string
  collectionId: string | 'all'
  sort: SortOption
}

export interface StyleOption {
  id: StyleType
  name: string
  description: string
  icon: string
}

export interface ModelOption {
  id: AIModel
  name: string
  description: string
  maxResolution: string
}
