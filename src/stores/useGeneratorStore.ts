import { create } from 'zustand'
import type { StyleType, AIModel, GenerationJob } from '@/types'
import { mockGenerationHistory } from '@/data/mockData'

interface GeneratorState {
  prompt: string
  negativePrompt: string
  selectedStyle: StyleType
  selectedModel: AIModel
  generationHistory: GenerationJob[]
  isGenerating: boolean
  width: number
  height: number
  guidanceScale: number
  seed: number | null

  setPrompt: (prompt: string) => void
  setNegativePrompt: (prompt: string) => void
  setStyle: (style: StyleType) => void
  setModel: (model: AIModel) => void
  setDimensions: (width: number, height: number) => void
  setGuidanceScale: (scale: number) => void
  setSeed: (seed: number | null) => void
  generate: () => void
  clearHistory: () => void
}

export const useGeneratorStore = create<GeneratorState>((set, get) => ({
  prompt: '',
  negativePrompt: '',
  selectedStyle: 'pixelart',
  selectedModel: 'pixelforge-v2',
  generationHistory: mockGenerationHistory,
  isGenerating: false,
  width: 512,
  height: 512,
  guidanceScale: 7,
  seed: null,

  setPrompt: (prompt) => set({ prompt }),
  setNegativePrompt: (prompt) => set({ negativePrompt: prompt }),
  setStyle: (style) => set({ selectedStyle: style }),
  setModel: (model) => set({ selectedModel: model }),
  setDimensions: (width, height) => set({ width, height }),
  setGuidanceScale: (scale) => set({ guidanceScale: scale }),
  setSeed: (seed) => set({ seed }),

  generate: () => {
    const { prompt, selectedStyle, selectedModel } = get()
    if (!prompt.trim()) return

    const newJob: GenerationJob = {
      id: `gen-${Date.now()}`,
      prompt: prompt.trim(),
      style: selectedStyle,
      model: selectedModel,
      status: 'queued',
      createdAt: new Date().toISOString(),
      progress: 0,
    }

    set((state) => ({
      isGenerating: true,
      generationHistory: [newJob, ...state.generationHistory],
      prompt: '',
    }))

    // Simulate generation progress
    setTimeout(() => {
      set((state) => ({
        generationHistory: state.generationHistory.map((job) =>
          job.id === newJob.id ? { ...job, status: 'generating', progress: 10 } : job
        ),
      }))
    }, 500)

    setTimeout(() => {
      set((state) => ({
        generationHistory: state.generationHistory.map((job) =>
          job.id === newJob.id ? { ...job, progress: 45 } : job
        ),
      }))
    }, 1500)

    setTimeout(() => {
      set((state) => ({
        generationHistory: state.generationHistory.map((job) =>
          job.id === newJob.id ? { ...job, progress: 80 } : job
        ),
      }))
    }, 3000)

    setTimeout(() => {
      set((state) => ({
        isGenerating: false,
        generationHistory: state.generationHistory.map((job) =>
          job.id === newJob.id
            ? {
                ...job,
                status: 'completed',
                progress: 100,
                completedAt: new Date().toISOString(),
                imageUrl: `https://placehold.co/${get().width}x${get().height}/1a1a2e/00f0ff?text=${encodeURIComponent(prompt.slice(0, 20))}`,
              }
            : job
        ),
      }))
    }, 5000)
  },

  clearHistory: () => set({ generationHistory: [] }),
}))
