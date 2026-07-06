import { create } from 'zustand'
import type { Collection } from '@/types'
import { mockCollections } from '@/data/mockData'

interface CollectionState {
  collections: Collection[]
  selectedCollection: Collection | null
  isLoading: boolean

  selectCollection: (collection: Collection | null) => void
  createCollection: (collection: Omit<Collection, 'id' | 'createdAt'>) => void
  deleteCollection: (id: string) => void
  updateCollection: (id: string, updates: Partial<Collection>) => void
  getCollectionById: (id: string) => Collection | undefined
}

export const useCollectionStore = create<CollectionState>((set, get) => ({
  collections: mockCollections,
  selectedCollection: null,
  isLoading: false,

  selectCollection: (collection) => set({ selectedCollection: collection }),

  createCollection: (data) => {
    const newCollection: Collection = {
      ...data,
      id: `col-${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    set((state) => ({
      collections: [...state.collections, newCollection],
    }))
  },

  deleteCollection: (id) =>
    set((state) => ({
      collections: state.collections.filter((c) => c.id !== id),
      selectedCollection:
        state.selectedCollection?.id === id ? null : state.selectedCollection,
    })),

  updateCollection: (id, updates) =>
    set((state) => ({
      collections: state.collections.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      ),
    })),

  getCollectionById: (id) => get().collections.find((c) => c.id === id),
}))
