import { create } from 'zustand'
import type { Asset, AssetType, StyleType, SortOption } from '@/types'
import { mockAssets } from '@/data/mockData'

interface FilterState {
  type: AssetType | 'all'
  style: StyleType | 'all'
  search: string
  collectionId: string | 'all'
  sort: SortOption
}

interface AssetState {
  assets: Asset[]
  selectedAsset: Asset | null
  filters: FilterState
  isLoading: boolean

  // Actions
  setFilters: (filters: Partial<FilterState>) => void
  resetFilters: () => void
  selectAsset: (asset: Asset | null) => void
  updateAsset: (id: string, updates: Partial<Asset>) => void
  deleteAsset: (id: string) => void
  addAsset: (asset: Asset) => void

  // Computed
  getFilteredAssets: () => Asset[]
  getAssetById: (id: string) => Asset | undefined
  getAssetsByCollection: (collectionId: string) => Asset[]
  getAssetsByType: (type: AssetType) => Asset[]
}

const defaultFilters: FilterState = {
  type: 'all',
  style: 'all',
  search: '',
  collectionId: 'all',
  sort: 'newest',
}

export const useAssetStore = create<AssetState>((set, get) => ({
  assets: mockAssets,
  selectedAsset: null,
  filters: { ...defaultFilters },
  isLoading: false,

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  resetFilters: () => set({ filters: { ...defaultFilters } }),

  selectAsset: (asset) => set({ selectedAsset: asset }),

  updateAsset: (id, updates) =>
    set((state) => ({
      assets: state.assets.map((a) =>
        a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a
      ),
      selectedAsset:
        state.selectedAsset?.id === id
          ? { ...state.selectedAsset, ...updates, updatedAt: new Date().toISOString() }
          : state.selectedAsset,
    })),

  deleteAsset: (id) =>
    set((state) => ({
      assets: state.assets.filter((a) => a.id !== id),
      selectedAsset: state.selectedAsset?.id === id ? null : state.selectedAsset,
    })),

  addAsset: (asset) =>
    set((state) => ({
      assets: [asset, ...state.assets],
    })),

  getFilteredAssets: () => {
    const { assets, filters } = get()
    let filtered = [...assets]

    if (filters.type !== 'all') {
      filtered = filtered.filter((a) => a.type === filters.type)
    }
    if (filters.style !== 'all') {
      filtered = filtered.filter((a) => a.style === filters.style)
    }
    if (filters.search) {
      const search = filters.search.toLowerCase()
      filtered = filtered.filter(
        (a) =>
          a.name.toLowerCase().includes(search) ||
          a.prompt.toLowerCase().includes(search) ||
          a.tags.some((t) => t.toLowerCase().includes(search))
      )
    }
    if (filters.collectionId !== 'all') {
      filtered = filtered.filter((a) => a.collectionId === filters.collectionId)
    }

    switch (filters.sort) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        break
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'type':
        filtered.sort((a, b) => a.type.localeCompare(b.type))
        break
    }

    return filtered
  },

  getAssetById: (id) => get().assets.find((a) => a.id === id),

  getAssetsByCollection: (collectionId) =>
    get().assets.filter((a) => a.collectionId === collectionId),

  getAssetsByType: (type) => get().assets.filter((a) => a.type === type),
}))
